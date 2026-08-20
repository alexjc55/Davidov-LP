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
  eyebrow: text("eyebrow"),
  headline: text("headline").notNull(),
  subheadline: text("subheadline").notNull(),
  primaryCtaLabel: text("primary_cta_label").notNull(),
  primaryCtaLink: text("primary_cta_link"),
  secondaryCtaLabel: text("secondary_cta_label").notNull(),
  secondaryCtaLink: text("secondary_cta_link"),
  backgroundImage: text("background_image"),
  slideImages: jsonb("slide_images").notNull().$type<string[]>().default([]),
  published: boolean("published").notNull().default(true),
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
  autoRotate: boolean("auto_rotate").notNull().default(true),
  description: text("description"),
  image: text("image"),
  ctaLabel: text("cta_label"),
  ctaLink: text("cta_link"),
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
  paragraphs: jsonb("paragraphs").notNull().$type<string[]>().default([]),
  bullets: jsonb("bullets").notNull().$type<string[]>().default([]),
  closing: text("closing"),
  isVisible: boolean("is_visible").notNull().default(true),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertLifecycleStepSchema = createInsertSchema(lifecycleStepsTable).omit({
  id: true,
  updatedAt: true,
});
export type InsertLifecycleStep = z.infer<typeof insertLifecycleStepSchema>;
export type LifecycleStep = typeof lifecycleStepsTable.$inferSelect;

// ---------- Capabilities (8 activity domains strip) ----------

export const capabilitiesTable = pgTable("capabilities", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  labelEn: text("label_en").notNull(),
  shortDescription: text("short_description").notNull(),
  image: text("image"),
  order: integer("order").notNull().default(0),
  published: boolean("published").notNull().default(true),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertCapabilitySchema = createInsertSchema(capabilitiesTable).omit({
  id: true,
  updatedAt: true,
});
export type InsertCapability = z.infer<typeof insertCapabilitySchema>;
export type Capability = typeof capabilitiesTable.$inferSelect;

// ---------- Advantages (10 reasons accordion) ----------

export const advantagesTable = pgTable("advantages", {
  id: serial("id").primaryKey(),
  number: text("number"),
  title: text("title").notNull(),
  intro: text("intro").notNull(),
  paragraphs: jsonb("paragraphs").notNull().$type<string[]>().default([]),
  bullets: jsonb("bullets").notNull().$type<string[]>().default([]),
  closing: text("closing"),
  order: integer("order").notNull().default(0),
  published: boolean("published").notNull().default(true),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertAdvantageSchema = createInsertSchema(advantagesTable).omit({
  id: true,
  updatedAt: true,
});
export type InsertAdvantage = z.infer<typeof insertAdvantageSchema>;
export type Advantage = typeof advantagesTable.$inferSelect;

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
  whatsapp: text("whatsapp"),
  workingHours: text("working_hours"),
  footerDescription: text("footer_description"),
  copyrightText: text("copyright_text"),
  socialLinks: jsonb("social_links")
    .notNull()
    .$type<Array<{ label: string; url: string }>>()
    .default([]),
  showPrivacyPolicy: boolean("show_privacy_policy").notNull().default(false),
  showTerms: boolean("show_terms").notNull().default(false),
  showSocialLinks: boolean("show_social_links").notNull().default(false),
  preloaderLabel: text("preloader_label"),
  leadWebhookEnabled: boolean("lead_webhook_enabled").notNull().default(false),
  leadWebhookUrl: text("lead_webhook_url"),
  ctaHeadline: text("cta_headline"),
  ctaDescription: text("cta_description"),
  ctaButtonText: text("cta_button_text"),
  ctaSuccessMessage: text("cta_success_message"),
  ctaBackgroundImage: text("cta_background_image"),
  seoTitle: text("seo_title"),
  seoDescription: text("seo_description"),
  seoOgImage: text("seo_og_image"),
  seoSiteUrl: text("seo_site_url"),
  seoKeywords: text("seo_keywords"),
  gaMeasurementId: text("ga_measurement_id"),
  fbPixelId: text("fb_pixel_id"),
  headScripts: text("head_scripts"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertSiteSettingsSchema = createInsertSchema(siteSettingsTable).omit({
  id: true,
  updatedAt: true,
});
export type InsertSiteSettings = z.infer<typeof insertSiteSettingsSchema>;
export type SiteSettings = typeof siteSettingsTable.$inferSelect;
