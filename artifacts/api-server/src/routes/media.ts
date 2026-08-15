import { Router, type IRouter } from "express";
import { openPublicFile, FileNotFoundError } from "../lib/fileStorage";

const router: IRouter = Router();

// GET /api/media/* — serve public uploaded files (admin-uploaded media) from
// local disk (UPLOADS_DIR env, default <cwd>/data/uploads).
router.get(/^\/(.+)$/, async (req, res) => {
  const filePath = req.params[0];
  if (!filePath || filePath.includes("..")) return res.status(400).json({ error: "invalid_path" });
  try {
    const file = await openPublicFile(filePath);
    res.status(200);
    res.setHeader("Content-Type", file.contentType);
    res.setHeader("Content-Length", String(file.size));
    res.setHeader("Cache-Control", `public, max-age=${24 * 3600}`);
    file.stream.on("error", (err) => {
      req.log.error({ err }, "media stream failed");
      res.destroy(err);
    });
    return file.stream.pipe(res);
  } catch (err) {
    if (err instanceof FileNotFoundError) return res.status(404).json({ error: "not_found" });
    req.log.error({ err }, "media serve failed");
    return res.status(500).json({ error: "internal" });
  }
});

export default router;
