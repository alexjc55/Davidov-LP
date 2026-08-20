import { Router, type IRouter, type Request, type Response, type NextFunction } from "express";
import { createHmac, timingSafeEqual, randomUUID } from "crypto";
import { execFile } from "child_process";
import { promisify } from "util";
import { writeFile, readFile, unlink, readdir } from "fs/promises";
import { tmpdir } from "os";
import { join, relative } from "path";

const execFileAsync = promisify(execFile);
import multer from "multer";
import { z } from "zod";
import { asc, eq } from "drizzle-orm";
import {
  db,
  capabilitiesTable,
  advantagesTable,
  lifecycleStepsTable,
  coreDomainsTable,
  capabilityStatsTable,
  productJourneyStagesTable,
  leadProjectTypesTable,
  projectsTable,
  leadsTable,
  heroContentTable,
  positioningContentTable,
  siteSettingsTable,
} from "@workspace/db";
import {
  savePublicFile,
  openPrivateFile,
  deletePrivateFile,
  deletePublicFile,
  publicUploadsDir,
  FileNotFoundError,
} from "../lib/fileStorage";

const router: IRouter = Router();

// ---------------------------------------------------------------------------
// Auth — single admin, password from ADMIN_PASSWORD secret, HMAC session cookie
// ---------------------------------------------------------------------------

const COOKIE_NAME = "davidov_admin";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12h

function sessionSecret(): string {
  const s = process.env.SESSION_SECRET;
  if (!s) throw new Error("SESSION_SECRET is not set");
  return s;
}

function sign(payload: string): string {
  return createHmac("sha256", sessionSecret()).update(payload).digest("hex");
}

function makeToken(): string {
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = `admin.${exp}`;
  return `${payload}.${sign(payload)}`;
}

function verifyToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, expStr, mac] = parts;
  const payload = `${role}.${expStr}`;
  const expected = sign(payload);
  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  return role === "admin" && Number(expStr) > Date.now();
}

function parseCookies(req: Request): Record<string, string> {
  const header = req.headers.cookie;
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
  }
  return out;
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!verifyToken(parseCookies(req)[COOKIE_NAME])) {
    return res.status(401).json({ error: "unauthorized" });
  }
  return next();
}

// Login rate limit: 10 attempts / 10 min per IP
const loginHits = new Map<string, number[]>();
function loginRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (loginHits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  if (hits.length >= 10) {
    loginHits.set(ip, hits);
    return true;
  }
  hits.push(now);
  loginHits.set(ip, hits);
  if (loginHits.size > 10000) loginHits.clear();
  return false;
}

router.post("/login", (req, res) => {
  const ip = req.ip ?? "unknown";
  if (loginRateLimited(ip)) return res.status(429).json({ error: "rate_limited" });
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    req.log.error("ADMIN_PASSWORD is not configured");
    return res.status(503).json({ error: "admin_not_configured" });
  }
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  const a = Buffer.from(password);
  const b = Buffer.from(adminPassword);
  const ok = a.length === b.length && timingSafeEqual(a, b);
  if (!ok) return res.status(401).json({ error: "invalid_password" });
  res.setHeader(
    "Set-Cookie",
    `${COOKIE_NAME}=${makeToken()}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${SESSION_TTL_MS / 1000}; Secure`
  );
  return res.json({ ok: true });
});

router.post("/logout", (req, res) => {
  res.setHeader("Set-Cookie", `${COOKIE_NAME}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0; Secure`);
  return res.json({ ok: true });
});

router.get("/me", (req, res) => {
  return res.json({ authenticated: verifyToken(parseCookies(req)[COOKIE_NAME]) });
});

// Everything below requires auth
router.use(requireAdmin);

// ---------------------------------------------------------------------------
// Generic collection CRUD
// ---------------------------------------------------------------------------

const strArr = z.array(z.string());
const collections = {
  capabilities: {
    table: capabilitiesTable,
    schema: z.object({
      title: z.string().trim().min(1),
      labelEn: z.string().trim().min(1),
      shortDescription: z.string().trim().min(1),
      image: z.string().nullable().optional(),
      order: z.number().int().optional(),
      published: z.boolean().optional(),
    }),
  },
  advantages: {
    table: advantagesTable,
    schema: z.object({
      number: z.string().nullable().optional(),
      title: z.string().trim().min(1),
      intro: z.string().trim().min(1),
      paragraphs: strArr.optional(),
      bullets: strArr.optional(),
      closing: z.string().nullable().optional(),
      order: z.number().int().optional(),
      published: z.boolean().optional(),
    }),
  },
  "lifecycle-steps": {
    table: lifecycleStepsTable,
    schema: z.object({
      key: z.string().trim().min(1).optional(),
      labelHe: z.string().trim().min(1),
      labelEn: z.string().trim().min(1),
      description: z.string().nullable().optional(),
      paragraphs: strArr.optional(),
      bullets: strArr.optional(),
      closing: z.string().nullable().optional(),
      order: z.number().int().optional(),
      isVisible: z.boolean().optional(),
    }),
  },
  "core-domains": {
    table: coreDomainsTable,
    schema: z.object({
      title: z.string().trim().min(1),
      subtitle: z.string().nullable().optional(),
      description: z.string().trim().min(1),
      emphasis: z.string().nullable().optional(),
      image: z.string().nullable().optional(),
      accentLabel: z.string().trim().min(1),
      statistics: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
      order: z.number().int().optional(),
      published: z.boolean().optional(),
    }),
  },
  "capability-stats": {
    table: capabilityStatsTable,
    schema: z.object({
      number: z.string().trim().min(1),
      title: z.string().trim().min(1),
      description: z.string().trim().min(1),
      shortLabel: z.string().nullable().optional(),
      order: z.number().int().optional(),
      published: z.boolean().optional(),
    }),
  },
  "product-journey": {
    table: productJourneyStagesTable,
    schema: z.object({
      stage: z.string().trim().min(1),
      title: z.string().trim().min(1),
      description: z.string().trim().min(1),
      image: z.string().nullable().optional(),
      technicalFile: z.string().nullable().optional(),
      order: z.number().int().optional(),
      published: z.boolean().optional(),
    }),
  },
  "lead-project-types": {
    table: leadProjectTypesTable,
    schema: z.object({
      label: z.string().trim().min(1),
      order: z.number().int().optional(),
      published: z.boolean().optional(),
    }),
  },
  projects: {
    table: projectsTable,
    schema: z.object({
      title: z.string().trim().min(1),
      slug: z
        .string()
        .trim()
        .min(1)
        .regex(/^[a-z0-9-]+$/),
      category: z.string().trim().min(1),
      location: z.string().nullable().optional(),
      shortDescription: z.string().nullable().optional(),
      description: z.string().nullable().optional(),
      coverImage: z.string().nullable().optional(),
      gallery: strArr.optional(),
      technicalDrawings: z
        .array(
          z.object({
            title: z.string(),
            url: z.string(),
            type: z.enum(["pdf", "image"]),
            preview: z.string().optional(),
          })
        )
        .optional(),
      year: z.number().int().nullable().optional(),
      projectType: z.string().nullable().optional(),
      services: strArr.optional(),
      planning: z.string().nullable().optional(),
      production: z.string().nullable().optional(),
      logistics: z.string().nullable().optional(),
      installation: z.string().nullable().optional(),
      scope: z.string().nullable().optional(),
      featured: z.boolean().optional(),
      drawingsFirst: z.boolean().optional(),
      order: z.number().int().optional(),
      published: z.boolean().optional(),
    }),
  },
} as const;

type CollectionKey = keyof typeof collections;

function getCollection(name: string) {
  return (collections as Record<string, (typeof collections)[CollectionKey] | undefined>)[name];
}

// List all rows (admin sees unpublished too)
router.get("/collections/:name", async (req, res) => {
  const col = getCollection(req.params.name);
  if (!col) return res.status(404).json({ error: "unknown_collection" });
  try {
    const t = col.table as typeof capabilitiesTable;
    const rows = await db.select().from(col.table).orderBy(asc(t.order), asc(t.id));
    return res.json(rows);
  } catch (err) {
    req.log.error({ err }, "admin list failed");
    return res.status(500).json({ error: "internal" });
  }
});

router.post("/collections/:name", async (req, res) => {
  const col = getCollection(req.params.name);
  if (!col) return res.status(404).json({ error: "unknown_collection" });
  const parsed = col.schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "invalid_fields", details: parsed.error.flatten().fieldErrors });
  }
  try {
    const t = col.table as typeof capabilitiesTable;
    const values: Record<string, unknown> = { ...parsed.data };
    if (values.order === undefined) {
      const rows = await db.select({ order: t.order }).from(col.table);
      values.order = rows.reduce((m, r) => Math.max(m, r.order), 0) + 1;
    }
    if (req.params.name === "lifecycle-steps" && values.key === undefined) {
      values.key = `step-${randomUUID().slice(0, 8)}`;
    }
    const [row] = await db.insert(col.table).values(values as never).returning();
    return res.status(201).json(row);
  } catch (err) {
    req.log.error({ err }, "admin create failed");
    return res.status(500).json({ error: "internal" });
  }
});

router.put("/collections/:name/:id", async (req, res) => {
  const col = getCollection(req.params.name);
  if (!col) return res.status(404).json({ error: "unknown_collection" });
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: "invalid_id" });
  const parsed = col.schema.partial().safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "invalid_fields", details: parsed.error.flatten().fieldErrors });
  }
  try {
    const t = col.table as typeof capabilitiesTable;
    const [row] = await db
      .update(col.table)
      .set({ ...(parsed.data as object), updatedAt: new Date() } as never)
      .where(eq(t.id, id))
      .returning();
    if (!row) return res.status(404).json({ error: "not_found" });
    return res.json(row);
  } catch (err) {
    req.log.error({ err }, "admin update failed");
    return res.status(500).json({ error: "internal" });
  }
});

router.delete("/collections/:name/:id", async (req, res) => {
  const col = getCollection(req.params.name);
  if (!col) return res.status(404).json({ error: "unknown_collection" });
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: "invalid_id" });
  try {
    const t = col.table as typeof capabilitiesTable;
    const [row] = await db.delete(col.table).where(eq(t.id, id)).returning();
    if (!row) return res.status(404).json({ error: "not_found" });
    return res.json({ ok: true });
  } catch (err) {
    req.log.error({ err }, "admin delete failed");
    return res.status(500).json({ error: "internal" });
  }
});

// Reorder: body { ids: [3,1,2] } → order becomes 1..n in that sequence
router.post("/collections/:name/reorder", async (req, res) => {
  const col = getCollection(req.params.name);
  if (!col) return res.status(404).json({ error: "unknown_collection" });
  const parsed = z.object({ ids: z.array(z.number().int()).min(1) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "invalid_fields" });
  try {
    const t = col.table as typeof capabilitiesTable;
    for (let i = 0; i < parsed.data.ids.length; i++) {
      await db.update(col.table).set({ order: i + 1, updatedAt: new Date() } as never).where(eq(t.id, parsed.data.ids[i]));
    }
    return res.json({ ok: true });
  } catch (err) {
    req.log.error({ err }, "admin reorder failed");
    return res.status(500).json({ error: "internal" });
  }
});

// ---------------------------------------------------------------------------
// Singletons: hero, positioning, settings
// ---------------------------------------------------------------------------

const singletons = {
  hero: {
    table: heroContentTable,
    schema: z.object({
      eyebrow: z.string().nullable().optional(),
      headline: z.string().trim().min(1).optional(),
      subheadline: z.string().trim().min(1).optional(),
      primaryCtaLabel: z.string().trim().min(1).optional(),
      primaryCtaLink: z.string().nullable().optional(),
      secondaryCtaLabel: z.string().trim().min(1).optional(),
      secondaryCtaLink: z.string().nullable().optional(),
      backgroundImage: z.string().nullable().optional(),
      slideImages: z.array(z.string()).optional(),
      published: z.boolean().optional(),
      projectBadge: z.string().nullable().optional(),
      statusIndicators: z
        .array(z.object({ stage: z.string(), status: z.string(), isActive: z.boolean() }))
        .optional(),
    }),
  },
  positioning: {
    table: positioningContentTable,
    schema: z.object({
      headline: z.string().trim().min(1).optional(),
      subheadline: z.string().trim().min(1).optional(),
      tagline: z.string().trim().min(1).optional(),
      autoRotate: z.boolean().optional(),
      description: z.string().nullable().optional(),
      image: z.string().nullable().optional(),
      ctaLabel: z.string().nullable().optional(),
      ctaLink: z.string().nullable().optional(),
    }),
  },
  settings: {
    table: siteSettingsTable,
    schema: z.object({
      companyName: z.string().trim().min(1).optional(),
      companyTagline: z.string().trim().min(1).optional(),
      phone: z.string().trim().min(1).optional(),
      email: z.string().trim().min(1).optional(),
      address: z.string().nullable().optional(),
      logoUrl: z.string().nullable().optional(),
      whatsapp: z.string().nullable().optional(),
      workingHours: z.string().nullable().optional(),
      footerDescription: z.string().nullable().optional(),
      copyrightText: z.string().nullable().optional(),
      socialLinks: z.array(z.object({ label: z.string(), url: z.string() })).optional(),
      showPrivacyPolicy: z.boolean().optional(),
      showTerms: z.boolean().optional(),
      showSocialLinks: z.boolean().optional(),
      preloaderLabel: z.string().nullable().optional(),
      leadWebhookEnabled: z.boolean().optional(),
      leadWebhookUrl: z.string().url().nullable().optional().or(z.literal("").transform(() => null)),
      ctaHeadline: z.string().nullable().optional(),
      ctaDescription: z.string().nullable().optional(),
      ctaButtonText: z.string().nullable().optional(),
      ctaSuccessMessage: z.string().nullable().optional(),
      ctaBackgroundImage: z.string().nullable().optional(),
      seoTitle: z.string().nullable().optional(),
      seoDescription: z.string().nullable().optional(),
      seoOgImage: z.string().nullable().optional(),
      seoSiteUrl: z.string().nullable().optional(),
      seoKeywords: z.string().nullable().optional(),
      gaMeasurementId: z.string().nullable().optional(),
      fbPixelId: z.string().nullable().optional(),
      headScripts: z.string().nullable().optional(),
    }),
  },
} as const;

router.get("/singletons/:name", async (req, res) => {
  const s = (singletons as unknown as Record<string, (typeof singletons)["hero"] | undefined>)[req.params.name];
  if (!s) return res.status(404).json({ error: "unknown_singleton" });
  try {
    const [row] = await db.select().from(s.table).limit(1);
    if (!row) return res.status(404).json({ error: "not_found" });
    return res.json(row);
  } catch (err) {
    req.log.error({ err }, "admin singleton get failed");
    return res.status(500).json({ error: "internal" });
  }
});

router.put("/singletons/:name", async (req, res) => {
  const s = (singletons as unknown as Record<string, (typeof singletons)["hero"] | undefined>)[req.params.name];
  if (!s) return res.status(404).json({ error: "unknown_singleton" });
  const parsed = s.schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "invalid_fields", details: parsed.error.flatten().fieldErrors });
  }
  try {
    const t = s.table as typeof heroContentTable;
    const [existing] = await db.select().from(s.table).limit(1);
    if (!existing) return res.status(404).json({ error: "not_found" });
    const [row] = await db
      .update(s.table)
      .set({ ...(parsed.data as object), updatedAt: new Date() } as never)
      .where(eq(t.id, existing.id))
      .returning();
    return res.json(row);
  } catch (err) {
    req.log.error({ err }, "admin singleton update failed");
    return res.status(500).json({ error: "internal" });
  }
});

// ---------------------------------------------------------------------------
// Leads (read + status)
// ---------------------------------------------------------------------------

router.get("/leads", async (req, res) => {
  try {
    const rows = await db.select().from(leadsTable).orderBy(asc(leadsTable.id));
    return res.json(rows.reverse());
  } catch (err) {
    req.log.error({ err }, "admin leads list failed");
    return res.status(500).json({ error: "internal" });
  }
});

router.patch("/leads/:id/status", async (req, res) => {
  const id = Number(req.params.id);
  const parsed = z.object({ status: z.enum(["new", "contacted", "inProgress", "closed"]) }).safeParse(req.body);
  if (!Number.isInteger(id) || !parsed.success) return res.status(400).json({ error: "invalid_fields" });
  try {
    const [row] = await db
      .update(leadsTable)
      .set({ status: parsed.data.status })
      .where(eq(leadsTable.id, id))
      .returning();
    if (!row) return res.status(404).json({ error: "not_found" });
    return res.json(row);
  } catch (err) {
    req.log.error({ err }, "admin lead status failed");
    return res.status(500).json({ error: "internal" });
  }
});

// Delete a lead (and its attachment from disk)
router.delete("/leads/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: "invalid_id" });
  try {
    const [lead] = await db.select().from(leadsTable).where(eq(leadsTable.id, id)).limit(1);
    if (!lead) return res.status(404).json({ error: "not_found" });
    // Remove from DB first so the record is gone even if file deletion fails.
    await db.delete(leadsTable).where(eq(leadsTable.id, id));
    // Clean up attachment from disk (best-effort — log but don't fail the response).
    if (lead.attachment?.startsWith("/objects/")) {
      const relPath = lead.attachment.slice("/objects/".length);
      try {
        await deletePrivateFile(relPath);
      } catch (fileErr) {
        req.log.warn({ err: fileErr, relPath }, "lead attachment delete failed");
      }
    }
    return res.json({ ok: true });
  } catch (err) {
    req.log.error({ err }, "admin lead delete failed");
    return res.status(500).json({ error: "internal" });
  }
});

// Download a lead attachment (private object) — admin only
router.get("/leads/:id/attachment", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: "invalid_id" });
  try {
    const [lead] = await db.select().from(leadsTable).where(eq(leadsTable.id, id)).limit(1);
    if (!lead?.attachment) return res.status(404).json({ error: "not_found" });
    // Attachment is stored as "/objects/leads/<id>" — maps to private uploads dir.
    if (!lead.attachment.startsWith("/objects/")) return res.status(404).json({ error: "not_found" });
    const relPath = lead.attachment.slice("/objects/".length);
    const file = await openPrivateFile(relPath);
    res.status(200);
    res.setHeader("Content-Type", file.contentType);
    res.setHeader("Content-Length", String(file.size));
    res.setHeader("Cache-Control", "private, max-age=60");
    if (file.originalName) {
      res.setHeader(
        "Content-Disposition",
        `attachment; filename*=UTF-8''${file.originalName}`,
      );
    }
    file.stream.on("error", (streamErr) => {
      req.log.error({ err: streamErr }, "lead attachment stream failed");
      res.destroy(streamErr);
    });
    return file.stream.pipe(res);
  } catch (err) {
    if (err instanceof FileNotFoundError) return res.status(404).json({ error: "not_found" });
    req.log.error({ err }, "admin lead attachment failed");
    return res.status(500).json({ error: "internal" });
  }
});

// ---------------------------------------------------------------------------
// Media upload — public object storage; DB stores the served URL
// ---------------------------------------------------------------------------

const MAX_UPLOAD = 15 * 1024 * 1024;
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: MAX_UPLOAD } });

const EXT_BY_TYPE: Record<string, string> = {
  "application/pdf": "pdf",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

function sniffContentType(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  if (buf.subarray(0, 5).toString("latin1") === "%PDF-") return "application/pdf";
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "image/png";
  if (buf.subarray(0, 4).toString("latin1") === "RIFF" && buf.subarray(8, 12).toString("latin1") === "WEBP")
    return "image/webp";
  return null;
}

router.post("/upload", (req, res) => {
  upload.single("file")(req, res, async (uploadErr: unknown) => {
    try {
      if (uploadErr) {
        if (uploadErr instanceof multer.MulterError && uploadErr.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({ error: "file_too_large" });
        }
        return res.status(400).json({ error: "upload_failed" });
      }
      const file = req.file;
      if (!file) return res.status(400).json({ error: "no_file" });
      const contentType = sniffContentType(file.buffer);
      if (!contentType || !EXT_BY_TYPE[contentType]) {
        return res.status(400).json({ error: "invalid_file_type" });
      }
      const filePath = `media/${randomUUID()}.${EXT_BY_TYPE[contentType]}`;
      await savePublicFile(filePath, file.buffer);
      // For PDFs, render a first-page preview image so the site can show a
      // thumbnail without a PDF viewer. Best-effort: if pdftoppm is missing
      // (e.g. some production images), the upload still succeeds without it.
      let previewUrl: string | null = null;
      if (contentType === "application/pdf") {
        const tmpBase = join(tmpdir(), `pdfprev-${randomUUID()}`);
        try {
          await writeFile(`${tmpBase}.pdf`, file.buffer);
          await execFileAsync(
            "pdftoppm",
            ["-png", "-f", "1", "-singlefile", "-r", "100", `${tmpBase}.pdf`, tmpBase],
            { timeout: 15_000 }
          );
          const png = await readFile(`${tmpBase}.png`);
          const previewPath = `media/${randomUUID()}-preview.png`;
          await savePublicFile(previewPath, png);
          previewUrl = `/api/media/${previewPath}`;
        } catch (previewErr) {
          req.log.warn({ err: previewErr }, "pdf preview generation failed");
        } finally {
          await Promise.allSettled([unlink(`${tmpBase}.pdf`), unlink(`${tmpBase}.png`)]);
        }
      }
      return res.status(201).json({ url: `/api/media/${filePath}`, contentType, previewUrl });
    } catch (err) {
      req.log.error({ err }, "admin upload failed");
      return res.status(500).json({ error: "internal" });
    }
  });
});

// ---------------------------------------------------------------------------
// Media cleanup — delete public media files not referenced in the DB
// ---------------------------------------------------------------------------

/** Recursively collect absolute paths of every file under `dir`. */
async function walkDir(dir: string): Promise<string[]> {
  let results: string[] = [];
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return results; // directory doesn't exist yet — nothing to clean up
  }
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(await walkDir(full));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

/**
 * POST /admin/media/cleanup
 * Scans the public uploads directory and deletes any file whose URL
 * (/api/media/<relPath>) is not referenced by any DB record.
 * Returns { ok, deleted, errors }.
 */
router.post("/media/cleanup", async (req, res) => {
  try {
    // ---- Collect every /api/media/* URL that is referenced in the DB --------
    const usedUrls = new Set<string>();
    const addUrl = (url: string | null | undefined) => {
      if (url?.startsWith("/api/media/")) usedUrls.add(url);
    };
    const addUrls = (urls: string[] | null | undefined) => {
      if (Array.isArray(urls)) urls.forEach(addUrl);
    };

    const [heroes, positionings, caps, domains, journeys, projs, settings] =
      await Promise.all([
        db
          .select({
            backgroundImage: heroContentTable.backgroundImage,
            slideImages: heroContentTable.slideImages,
          })
          .from(heroContentTable),
        db
          .select({ image: positioningContentTable.image })
          .from(positioningContentTable),
        db
          .select({ image: capabilitiesTable.image })
          .from(capabilitiesTable),
        db
          .select({ image: coreDomainsTable.image })
          .from(coreDomainsTable),
        db
          .select({
            image: productJourneyStagesTable.image,
            technicalFile: productJourneyStagesTable.technicalFile,
          })
          .from(productJourneyStagesTable),
        db
          .select({
            coverImage: projectsTable.coverImage,
            gallery: projectsTable.gallery,
            technicalDrawings: projectsTable.technicalDrawings,
          })
          .from(projectsTable),
        db
          .select({
            logoUrl: siteSettingsTable.logoUrl,
            ctaBackgroundImage: siteSettingsTable.ctaBackgroundImage,
            seoOgImage: siteSettingsTable.seoOgImage,
          })
          .from(siteSettingsTable),
      ]);

    for (const r of heroes) {
      addUrl(r.backgroundImage);
      addUrls(r.slideImages);
    }
    for (const r of positionings) addUrl(r.image);
    for (const r of caps) addUrl(r.image);
    for (const r of domains) addUrl(r.image);
    for (const r of journeys) {
      addUrl(r.image);
      addUrl(r.technicalFile);
    }
    for (const r of projs) {
      addUrl(r.coverImage);
      addUrls(r.gallery);
      if (Array.isArray(r.technicalDrawings)) {
        for (const d of r.technicalDrawings as Array<{
          url?: string;
          preview?: string;
        }>) {
          addUrl(d.url);
          addUrl(d.preview);
        }
      }
    }
    for (const r of settings) {
      addUrl(r.logoUrl);
      addUrl(r.ctaBackgroundImage);
      addUrl(r.seoOgImage);
    }

    // ---- Walk public uploads dir and delete orphans -------------------------
    const publicDir = publicUploadsDir();
    const allFiles = await walkDir(publicDir);
    let deleted = 0;
    const errors: string[] = [];

    for (const absPath of allFiles) {
      const relPath = relative(publicDir, absPath);
      // Normalise path separators (Windows safety, though we run on Linux)
      const urlPath = relPath.split("\\").join("/");
      const url = `/api/media/${urlPath}`;
      if (!usedUrls.has(url)) {
        try {
          await deletePublicFile(relPath);
          deleted++;
        } catch (fileErr) {
          errors.push(relPath);
          req.log.warn({ err: fileErr, relPath }, "media cleanup delete failed");
        }
      }
    }

    return res.json({ ok: true, deleted, errors });
  } catch (err) {
    req.log.error({ err }, "admin media cleanup failed");
    return res.status(500).json({ error: "internal" });
  }
});

export default router;
