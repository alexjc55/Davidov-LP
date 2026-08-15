import {
  pgTable,
  serial,
  text,
  boolean,
  integer,
  jsonb,
  timestamp,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

// ---------- Portfolio Projects ----------

export type ProjectTechnicalDrawing = {
  title: string;
  /** "image" — rendered drawing (CAD export, plan, 3D view); "pdf" — document */
  type: "image" | "pdf";
  url: string;
  /** Rendered preview image of the drawing (e.g. first PDF page) */
  preview?: string;
};

export const projectsTable = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  category: text("category").notNull(),
  location: text("location"),
  shortDescription: text("short_description"),
  description: text("description"),
  coverImage: text("cover_image"),
  gallery: jsonb("gallery").notNull().$type<string[]>().default([]),
  technicalDrawings: jsonb("technical_drawings")
    .notNull()
    .$type<ProjectTechnicalDrawing[]>()
    .default([]),
  year: integer("year"),
  projectType: text("project_type"),
  services: jsonb("services").notNull().$type<string[]>().default([]),
  // Free-text engineering narrative per lifecycle area (planning, production, logistics, installation)
  planning: text("planning"),
  production: text("production"),
  logistics: text("logistics"),
  installation: text("installation"),
  scope: text("scope"),
  featured: boolean("featured").notNull().default(false),
  // When true, technical drawings are the primary media: card preview + top of detail page.
  drawingsFirst: boolean("drawings_first").notNull().default(false),
  order: integer("order").notNull().default(0),
  published: boolean("published").notNull().default(false),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertProjectSchema = createInsertSchema(projectsTable).omit({
  id: true,
  updatedAt: true,
});
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = typeof projectsTable.$inferSelect;
