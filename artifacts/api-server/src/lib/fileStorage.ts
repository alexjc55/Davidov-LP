import { createReadStream, type ReadStream } from "fs";
import { mkdir, writeFile, readFile, stat, unlink } from "fs/promises";
import path from "path";

/**
 * Local-disk file storage for uploads.
 *
 * Layout (configurable via the UPLOADS_DIR env var; defaults to
 * `<cwd>/data/uploads`):
 *   <UPLOADS_DIR>/public/media/...   — admin-uploaded media, served at /api/media/*
 *   <UPLOADS_DIR>/private/leads/...  — lead attachments (admin-only download);
 *                                      each file has a sidecar `<name>.meta.json`
 *                                      with { contentType, originalName }.
 */

export class FileNotFoundError extends Error {
  constructor() {
    super("File not found");
    this.name = "FileNotFoundError";
    Object.setPrototypeOf(this, FileNotFoundError.prototype);
  }
}

export function uploadsBaseDir(): string {
  return path.resolve(
    process.env.UPLOADS_DIR || path.join(process.cwd(), "data", "uploads"),
  );
}

export function publicUploadsDir(): string {
  return path.join(uploadsBaseDir(), "public");
}

export function privateUploadsDir(): string {
  return path.join(uploadsBaseDir(), "private");
}

// Resolve `relPath` under `root`, refusing traversal outside of it.
function safeJoin(root: string, relPath: string): string {
  const resolved = path.normalize(path.join(root, relPath));
  if (resolved !== root && !resolved.startsWith(root + path.sep)) {
    throw new FileNotFoundError();
  }
  return resolved;
}

const CONTENT_TYPE_BY_EXT: Record<string, string> = {
  ".pdf": "application/pdf",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

export function contentTypeForFile(filePath: string): string {
  return (
    CONTENT_TYPE_BY_EXT[path.extname(filePath).toLowerCase()] ||
    "application/octet-stream"
  );
}

export interface StoredFile {
  stream: ReadStream;
  size: number;
  contentType: string;
  originalName?: string;
}

export async function savePublicFile(
  relPath: string,
  buffer: Buffer,
): Promise<void> {
  const filePath = safeJoin(publicUploadsDir(), relPath);
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, buffer);
}

/**
 * Delete a file from the public uploads directory.
 * Silently ignores ENOENT (file already absent).
 */
export async function deletePublicFile(relPath: string): Promise<void> {
  try {
    const filePath = safeJoin(publicUploadsDir(), relPath);
    await unlink(filePath);
  } catch (err: unknown) {
    if ((err as NodeJS.ErrnoException).code !== "ENOENT") throw err;
  }
}

export async function openPublicFile(relPath: string): Promise<StoredFile> {
  const filePath = safeJoin(publicUploadsDir(), relPath);
  let info;
  try {
    info = await stat(filePath);
  } catch {
    throw new FileNotFoundError();
  }
  if (!info.isFile()) throw new FileNotFoundError();
  return {
    stream: createReadStream(filePath),
    size: info.size,
    contentType: contentTypeForFile(filePath),
  };
}

interface PrivateFileMeta {
  contentType?: string;
  originalName?: string;
}

export async function savePrivateFile(
  relPath: string,
  buffer: Buffer,
  meta: PrivateFileMeta,
): Promise<void> {
  const filePath = safeJoin(privateUploadsDir(), relPath);
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, buffer);
  await writeFile(`${filePath}.meta.json`, JSON.stringify(meta));
}

/**
 * Delete a file from the private uploads directory, along with its
 * `.meta.json` sidecar. Silently ignores ENOENT for either file.
 */
export async function deletePrivateFile(relPath: string): Promise<void> {
  const filePath = safeJoin(privateUploadsDir(), relPath);
  await Promise.allSettled([
    unlink(filePath).catch((err: unknown) => {
      if ((err as NodeJS.ErrnoException).code !== "ENOENT") throw err;
    }),
    unlink(`${filePath}.meta.json`).catch((err: unknown) => {
      if ((err as NodeJS.ErrnoException).code !== "ENOENT") throw err;
    }),
  ]);
}

export async function openPrivateFile(relPath: string): Promise<StoredFile> {
  const filePath = safeJoin(privateUploadsDir(), relPath);
  let info;
  try {
    info = await stat(filePath);
  } catch {
    throw new FileNotFoundError();
  }
  if (!info.isFile()) throw new FileNotFoundError();
  let meta: PrivateFileMeta = {};
  try {
    meta = JSON.parse(await readFile(`${filePath}.meta.json`, "utf8"));
  } catch {
    // No sidecar metadata — fall back to defaults.
  }
  return {
    stream: createReadStream(filePath),
    size: info.size,
    contentType: meta.contentType || "application/octet-stream",
    originalName: meta.originalName,
  };
}
