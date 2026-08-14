import {
  pgTable,
  serial,
  text,
  boolean,
  integer,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

// ---------- Hero Content ----------

export const heroContentTable = pgTable("hero_content", {
  id: serial("id").primaryKey(),
  headline: text("headline").notNull(),
  subheadline: text("subheadline").notNull(),
  primaryCtaLabel: text("primary_cta_label").notNull(),
  secondaryCtaLabel: text("secondary_cta_label").notNull(),
  projectBadge: text("project_badge"),
  statusIndicators: jsonb("status_indicators")
    .notNull()
    .$type<Array<{ stage: string; status: string; isActive: boolean }>>()
    .default([]),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertHeroContentSchema = createInsertSchema(heroContentTable).omit({
  id: true,
  updatedAt: true,
});
export type InsertHeroContent = z.infer<typeof insertHeroContentSchema>;
export type HeroContent = typeof heroContentTable.$inferSelect;

// ---------- Positioning Content ----------

export const positioningContentTable = pgTable("positioning_content", {
  id: serial("id").primaryKey(),
  headline: text("headline").notNull(),
  subheadline: text("subheadline").notNull(),
  tagline: text("tagline").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertPositioningContentSchema = createInsertSchema(
  positioningContentTable
).omit({ id: true, updatedAt: true });
export type InsertPositioningContent = z.infer<typeof insertPositioningContentSchema>;
export type PositioningContent = typeof positioningContentTable.$inferSelect;

// ---------- Lifecycle Steps ----------

export const lifecycleStepsTable = pgTable("lifecycle_steps", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  labelHe: text("label_he").notNull(),
  labelEn: text("label_en").notNull(),
  order: integer("order").notNull(),
  description: text("description"),
  isVisible: boolean("is_visible").notNull().default(true),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertLifecycleStepSchema = createInsertSchema(lifecycleStepsTable).omit({
  id: true,
  updatedAt: true,
});
export type InsertLifecycleStep = z.infer<typeof insertLifecycleStepSchema>;
export type LifecycleStep = typeof lifecycleStepsTable.$inferSelect;

// ---------- Core Domains (3 core capability areas) ----------

export const coreDomainsTable = pgTable("core_domains", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  subtitle: text("subtitle"),
  description: text("description").notNull(),
  emphasis: text("emphasis"),
  image: text("image"),
  accentLabel: text("accent_label").notNull(),
  statistics: jsonb("statistics")
    .notNull()
    .$type<Array<{ value: string; label: string }>>()
    .default([]),
  order: integer("order").notNull().default(0),
  published: boolean("published").notNull().default(true),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertCoreDomainSchema = createInsertSchema(coreDomainsTable).omit({
  id: true,
  updatedAt: true,
});
export type InsertCoreDomain = z.infer<typeof insertCoreDomainSchema>;
export type CoreDomain = typeof coreDomainsTable.$inferSelect;

// ---------- Product Journey ("מהשרטוט למוצר" — drawing → 3D → production → finished) ----------

export const productJourneyStagesTable = pgTable("product_journey_stages", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id"),
  stage: text("stage").notNull(), // drawing | 3d | production | finished
  title: text("title").notNull(),
  description: text("description").notNull(),
  image: text("image"),
  technicalFile: text("technical_file"),
  order: integer("order").notNull().default(0),
  published: boolean("published").notNull().default(true),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertProductJourneyStageSchema = createInsertSchema(
  productJourneyStagesTable
)
  .omit({ id: true, updatedAt: true })
  .extend({
    stage: z.enum(["drawing", "3d", "production", "finished"]),
  });
export type InsertProductJourneyStage = z.infer<typeof insertProductJourneyStageSchema>;
export type ProductJourneyStage = typeof productJourneyStagesTable.$inferSelect;

// ---------- Capability Stats ("המספרים שמאחורי היכולת") ----------

export const capabilityStatsTable = pgTable("capability_stats", {
  id: serial("id").primaryKey(),
  number: text("number").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  shortLabel: text("short_label"),
  order: integer("order").notNull().default(0),
  published: boolean("published").notNull().default(true),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertCapabilityStatSchema = createInsertSchema(capabilityStatsTable).omit({
  id: true,
  updatedAt: true,
});
export type InsertCapabilityStat = z.infer<typeof insertCapabilityStatSchema>;
export type CapabilityStat = typeof capabilityStatsTable.$inferSelect;

// ---------- Leads ("בואו נדבר על הפרויקט" — project inquiries) ----------

export const leadProjectTypesTable = pgTable("lead_project_types", {
  id: serial("id").primaryKey(),
  label: text("label").notNull(),
  order: integer("order").notNull().default(0),
  published: boolean("published").notNull().default(true),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertLeadProjectTypeSchema = createInsertSchema(leadProjectTypesTable).omit({
  id: true,
  updatedAt: true,
});
export type InsertLeadProjectType = z.infer<typeof insertLeadProjectTypeSchema>;
export type LeadProjectType = typeof leadProjectTypesTable.$inferSelect;

export const leadsTable = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  company: text("company"),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  projectType: text("project_type").notNull(),
  message: text("message"),
  attachment: text("attachment"),
  status: text("status").notNull().default("new"), // new | contacted | inProgress | closed
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertLeadSchema = createInsertSchema(leadsTable)
  .omit({ id: true, createdAt: true })
  .extend({
    status: z.enum(["new", "contacted", "inProgress", "closed"]).default("new"),
  });
export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Lead = typeof leadsTable.$inferSelect;

// ---------- Site Settings ----------

export const siteSettingsTable = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  companyName: text("company_name").notNull(),
  companyTagline: text("company_tagline").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  address: text("address"),
  logoUrl: text("logo_url"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertSiteSettingsSchema = createInsertSchema(siteSettingsTable).omit({
  id: true,
  updatedAt: true,
});
export type InsertSiteSettings = z.infer<typeof insertSiteSettingsSchema>;
export type SiteSettings = typeof siteSettingsTable.$inferSelect;
