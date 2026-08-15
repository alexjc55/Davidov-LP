import { Router, type IRouter } from "express";
import multer from "multer";
import { randomUUID } from "crypto";
import { z } from "zod";
import { eq, and } from "drizzle-orm";
import { db, leadsTable, leadProjectTypesTable, siteSettingsTable } from "@workspace/db";
import { ObjectStorageService } from "../lib/objectStorage";

const router: IRouter = Router();

// POSTs lead data to the operator-configured webhook URL (if enabled in
// site settings). Best-effort: errors are logged, never surfaced to the client.
async function notifyLeadWebhook(
  log: { info: (o: object, m: string) => void; warn: (o: object, m: string) => void },
  payload: Record<string, unknown>
): Promise<void> {
  try {
    const [settings] = await db.select().from(siteSettingsTable).limit(1);
    if (!settings?.leadWebhookEnabled || !settings.leadWebhookUrl) return;
    const url = settings.leadWebhookUrl;
    if (!/^https?:\/\//i.test(url)) return;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10_000);
    try {
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "lead.created", lead: payload }),
        signal: controller.signal,
      });
      log.info({ leadId: payload.id, status: resp.status }, "Lead webhook delivered");
    } finally {
      clearTimeout(timer);
    }
  } catch (err) {
    log.warn({ err, leadId: payload.id }, "Lead webhook delivery failed");
  }
}

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
const ALLOWED_MIME = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

// Simple in-memory per-IP rate limiter: max 5 submissions per 10 minutes.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const rateMap = new Map<string, number[]>();
function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (rateMap.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (hits.length >= RATE_MAX) {
    rateMap.set(ip, hits);
    return true;
  }
  hits.push(now);
  rateMap.set(ip, hits);
  if (rateMap.size > 10000) rateMap.clear(); // bound memory
  return false;
}

// Magic-byte validation — do not trust the client-declared mimetype.
function sniffContentType(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  if (buf.subarray(0, 5).toString("latin1") === "%PDF-") return "application/pdf";
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "image/png";
  if (buf.subarray(0, 4).toString("latin1") === "RIFF" && buf.subarray(8, 12).toString("latin1") === "WEBP") return "image/webp";
  return null;
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE },
});

const leadBodySchema = z.object({
  name: z.string().trim().min(2).max(200),
  company: z.string().trim().max(200).optional().or(z.literal("")),
  phone: z.string().trim().min(7).max(30),
  email: z.string().trim().email().max(200),
  projectType: z.string().trim().min(1).max(100),
  message: z.string().trim().max(4000).optional().or(z.literal("")),
});

// POST /api/leads — multipart/form-data (fields + optional "attachment" file)
router.post("/", (req, res) => {
  const ip = req.ip ?? "unknown";
  if (isRateLimited(ip)) {
    return res.status(429).json({ error: "rate_limited" });
  }
  return upload.single("attachment")(req, res, async (uploadErr: unknown) => {
    try {
      if (uploadErr) {
        if (uploadErr instanceof multer.MulterError && uploadErr.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({ error: "file_too_large" });
        }
        req.log.error({ err: uploadErr }, "Lead attachment upload error");
        return res.status(400).json({ error: "upload_failed" });
      }

      const parsed = leadBodySchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "invalid_fields", details: parsed.error.flatten().fieldErrors });
      }

      // Validate projectType against published options in the DB.
      const [typeRow] = await db
        .select({ id: leadProjectTypesTable.id })
        .from(leadProjectTypesTable)
        .where(
          and(
            eq(leadProjectTypesTable.label, parsed.data.projectType),
            eq(leadProjectTypesTable.published, true)
          )
        )
        .limit(1);
      if (!typeRow) {
        return res.status(400).json({ error: "invalid_project_type" });
      }

      let attachmentPath: string | null = null;
      const file = req.file;
      if (file) {
        const sniffed = sniffContentType(file.buffer);
        if (!sniffed || !ALLOWED_MIME.has(sniffed) || !ALLOWED_MIME.has(file.mimetype)) {
          return res.status(400).json({ error: "invalid_file_type" });
        }
        const svc = new ObjectStorageService();
        const privateDir = svc.getPrivateObjectDir().replace(/\/$/, "");
        const objectId = randomUUID();
        const fullPath = `${privateDir}/leads/${objectId}`;
        const { bucketName, objectName } = parseObjectPath(fullPath);
        const { objectStorageClient } = await import("../lib/objectStorage");
        const gcsFile = objectStorageClient.bucket(bucketName).file(objectName);
        await gcsFile.save(file.buffer, {
          contentType: sniffContentType(file.buffer) ?? "application/octet-stream",
          metadata: {
            metadata: { originalName: encodeURIComponent(file.originalname) },
          },
          resumable: false,
        });
        attachmentPath = `/objects/leads/${objectId}`;
      }

      const [row] = await db
        .insert(leadsTable)
        .values({
          name: parsed.data.name,
          company: parsed.data.company || null,
          phone: parsed.data.phone,
          email: parsed.data.email,
          projectType: parsed.data.projectType,
          message: parsed.data.message || null,
          attachment: attachmentPath,
          status: "new",
        })
        .returning({ id: leadsTable.id });

      req.log.info({ leadId: row.id, hasAttachment: !!attachmentPath }, "New lead received");

      // Fire-and-forget webhook: never blocks or fails the lead submission.
      void notifyLeadWebhook(req.log, {
        id: row.id,
        name: parsed.data.name,
        company: parsed.data.company || null,
        phone: parsed.data.phone,
        email: parsed.data.email,
        projectType: parsed.data.projectType,
        message: parsed.data.message || null,
        hasAttachment: !!attachmentPath,
        createdAt: new Date().toISOString(),
      });

      return res.status(201).json({ id: row.id });
    } catch (err) {
      req.log.error({ err }, "Failed to create lead");
      return res.status(500).json({ error: "Internal server error" });
    }
  });
});

function parseObjectPath(path: string): { bucketName: string; objectName: string } {
  if (!path.startsWith("/")) path = `/${path}`;
  const parts = path.split("/");
  const bucketName = parts[1];
  const objectName = parts.slice(2).join("/");
  return { bucketName, objectName };
}

export default router;
