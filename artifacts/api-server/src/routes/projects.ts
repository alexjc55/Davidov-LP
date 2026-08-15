import { Router } from "express";
import { db, projectsTable } from "@workspace/db";
import { and, asc, eq } from "drizzle-orm";

const router = Router();

function toApi(row: typeof projectsTable.$inferSelect) {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category,
    location: row.location,
    shortDescription: row.shortDescription,
    description: row.description,
    coverImage: row.coverImage,
    gallery: row.gallery,
    technicalDrawings: row.technicalDrawings,
    year: row.year,
    projectType: row.projectType,
    services: row.services,
    planning: row.planning,
    production: row.production,
    logistics: row.logistics,
    installation: row.installation,
    scope: row.scope,
    featured: row.featured,
    drawingsFirst: row.drawingsFirst,
    order: row.order,
  };
}

// GET /api/projects — published only, ordered
router.get("/", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(projectsTable)
      .where(eq(projectsTable.published, true))
      .orderBy(asc(projectsTable.order), asc(projectsTable.id));
    return res.json(rows.map(toApi));
  } catch (err) {
    req.log.error({ err }, "Failed to fetch projects");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/projects/:slug — published only
router.get("/:slug", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(projectsTable)
      .where(
        and(
          eq(projectsTable.slug, req.params.slug),
          eq(projectsTable.published, true),
        ),
      )
      .limit(1);
    if (rows.length === 0) {
      return res.status(404).json({ error: "Project not found" });
    }
    return res.json(toApi(rows[0]));
  } catch (err) {
    req.log.error({ err }, "Failed to fetch project");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
