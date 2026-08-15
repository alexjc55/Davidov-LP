import { Router, type IRouter } from "express";
import { ObjectStorageService } from "../lib/objectStorage";

const router: IRouter = Router();

// GET /api/media/* — serve public object-storage files (admin-uploaded media)
router.get(/^\/(.+)$/, async (req, res) => {
  const filePath = req.params[0];
  if (!filePath || filePath.includes("..")) return res.status(400).json({ error: "invalid_path" });
  try {
    const svc = new ObjectStorageService();
    const file = await svc.searchPublicObject(filePath);
    if (!file) return res.status(404).json({ error: "not_found" });
    const response = await svc.downloadObject(file, 24 * 3600);
    res.status(200);
    response.headers.forEach((v, k) => res.setHeader(k, v));
    const reader = response.body?.getReader();
    if (!reader) return res.end();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      res.write(Buffer.from(value));
    }
    return res.end();
  } catch (err) {
    req.log.error({ err }, "media serve failed");
    return res.status(500).json({ error: "internal" });
  }
});

export default router;
