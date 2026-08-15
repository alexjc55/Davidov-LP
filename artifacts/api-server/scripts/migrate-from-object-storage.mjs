// One-time migration: copy uploaded files from Replit Object Storage to local
// disk (UPLOADS_DIR, default <cwd>/data/uploads). Run from artifacts/api-server:
//   node scripts/migrate-from-object-storage.mjs
// Requires Replit env (sidecar auth) plus PUBLIC_OBJECT_SEARCH_PATHS and
// PRIVATE_OBJECT_DIR. Safe to re-run; existing local files are overwritten.
import { Storage } from "@google-cloud/storage";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

const SIDECAR = "http://127.0.0.1:1106";
const client = new Storage({
  credentials: {
    audience: "replit",
    subject_token_type: "access_token",
    token_url: `${SIDECAR}/token`,
    type: "external_account",
    credential_source: {
      url: `${SIDECAR}/credential`,
      format: { type: "json", subject_token_field_name: "access_token" },
    },
    universe_domain: "googleapis.com",
  },
  projectId: "",
});

const baseDir = path.resolve(
  process.env.UPLOADS_DIR || path.join(process.cwd(), "data", "uploads"),
);

function parsePath(p) {
  const clean = p.replace(/^\/+/, "").replace(/\/+$/, "");
  const slash = clean.indexOf("/");
  return { bucket: clean.slice(0, slash), prefix: clean.slice(slash + 1) };
}

async function copyTree(storagePath, localRoot, { withMeta } = {}) {
  const { bucket, prefix } = parsePath(storagePath);
  const [files] = await client.bucket(bucket).getFiles({ prefix: `${prefix}/` });
  let copied = 0;
  for (const file of files) {
    const rel = file.name.slice(prefix.length + 1);
    if (!rel || file.name.endsWith("/")) continue; // skip directory placeholders
    const dest = path.join(localRoot, rel);
    await mkdir(path.dirname(dest), { recursive: true });
    const [buf] = await file.download();
    await writeFile(dest, buf);
    if (withMeta) {
      const meta = {
        contentType: file.metadata.contentType || "application/octet-stream",
        originalName: file.metadata.metadata?.originalName,
      };
      await writeFile(`${dest}.meta.json`, JSON.stringify(meta));
    }
    copied++;
    console.log(`copied ${file.name} -> ${dest}`);
  }
  return copied;
}

let total = 0;
const publicPaths = (process.env.PUBLIC_OBJECT_SEARCH_PATHS || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
for (const p of publicPaths) {
  total += await copyTree(p, path.join(baseDir, "public"));
}
const privateDir = process.env.PRIVATE_OBJECT_DIR || "";
if (privateDir) {
  total += await copyTree(privateDir, path.join(baseDir, "private"), {
    withMeta: true,
  });
}
console.log(`Done. ${total} file(s) copied to ${baseDir}`);
