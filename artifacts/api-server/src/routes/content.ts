import { Router } from "express";
import { db } from "@workspace/db";
import {
  heroContentTable,
  positioningContentTable,
  lifecycleStepsTable,
  siteSettingsTable,
  coreDomainsTable,
  productJourneyStagesTable,
  capabilityStatsTable,
  leadProjectTypesTable,
  capabilitiesTable,
  advantagesTable,
} from "@workspace/db";
import { asc, eq } from "drizzle-orm";

const router = Router();

// GET /api/content/hero
router.get("/hero", async (req, res) => {
  try {
    const rows = await db.select().from(heroContentTable).limit(1);
    if (rows.length === 0) {
      return res.status(404).json({ error: "Hero content not found" });
    }
    const row = rows[0];
    return res.json({
      headline: row.headline,
      subheadline: row.subheadline,
      primaryCtaLabel: row.primaryCtaLabel,
      secondaryCtaLabel: row.secondaryCtaLabel,
      projectBadge: row.projectBadge ?? undefined,
      statusIndicators: row.statusIndicators,
      eyebrow: row.eyebrow ?? null,
      primaryCtaLink: row.primaryCtaLink ?? null,
      secondaryCtaLink: row.secondaryCtaLink ?? null,
      backgroundImage: row.backgroundImage ?? null,
      slideImages: row.slideImages ?? [],
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch hero content");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/content/positioning
router.get("/positioning", async (req, res) => {
  try {
    const rows = await db.select().from(positioningContentTable).limit(1);
    if (rows.length === 0) {
      return res.status(404).json({ error: "Positioning content not found" });
    }
    const row = rows[0];
    return res.json({
      headline: row.headline,
      subheadline: row.subheadline,
      tagline: row.tagline,
      autoRotate: row.autoRotate,
      description: row.description ?? null,
      image: row.image ?? null,
      ctaLabel: row.ctaLabel ?? null,
      ctaLink: row.ctaLink ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch positioning content");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/content/lifecycle-steps
router.get("/lifecycle-steps", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(lifecycleStepsTable)
      .where(eq(lifecycleStepsTable.isVisible, true))
      .orderBy(asc(lifecycleStepsTable.order));

    return res.json(
      rows.map((row) => ({
        id: row.id,
        key: row.key,
        labelHe: row.labelHe,
        labelEn: row.labelEn,
        order: row.order,
        description: row.description ?? null,
        paragraphs: row.paragraphs ?? [],
        bullets: row.bullets ?? [],
        closing: row.closing ?? null,
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Failed to fetch lifecycle steps");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/content/core-domains
router.get("/core-domains", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(coreDomainsTable)
      .where(eq(coreDomainsTable.published, true))
      .orderBy(asc(coreDomainsTable.order));

    return res.json(
      rows.map((row) => ({
        id: row.id,
        title: row.title,
        subtitle: row.subtitle ?? null,
        description: row.description,
        emphasis: row.emphasis ?? null,
        image: row.image ?? null,
        accentLabel: row.accentLabel,
        statistics: row.statistics,
        order: row.order,
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Failed to fetch core domains");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/content/product-journey
router.get("/product-journey", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(productJourneyStagesTable)
      .where(eq(productJourneyStagesTable.published, true))
      .orderBy(asc(productJourneyStagesTable.order));

    return res.json(
      rows.map((row) => ({
        id: row.id,
        projectId: row.projectId ?? null,
        stage: row.stage,
        title: row.title,
        description: row.description,
        image: row.image ?? null,
        technicalFile: row.technicalFile ?? null,
        order: row.order,
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Failed to fetch product journey stages");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/content/capability-stats
router.get("/capability-stats", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(capabilityStatsTable)
      .where(eq(capabilityStatsTable.published, true))
      .orderBy(asc(capabilityStatsTable.order));

    return res.json(
      rows.map((row) => ({
        id: row.id,
        number: row.number,
        title: row.title,
        description: row.description,
        shortLabel: row.shortLabel ?? null,
        order: row.order,
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Failed to fetch capability stats");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/content/lead-project-types
router.get("/lead-project-types", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(leadProjectTypesTable)
      .where(eq(leadProjectTypesTable.published, true))
      .orderBy(asc(leadProjectTypesTable.order));

    return res.json(rows.map((r) => ({ id: r.id, label: r.label, order: r.order })));
  } catch (err) {
    req.log.error({ err }, "Failed to fetch lead project types");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/content/capabilities
router.get("/capabilities", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(capabilitiesTable)
      .where(eq(capabilitiesTable.published, true))
      .orderBy(asc(capabilitiesTable.order));
    return res.json(
      rows.map((row) => ({
        id: row.id,
        title: row.title,
        labelEn: row.labelEn,
        shortDescription: row.shortDescription,
        image: row.image ?? null,
        order: row.order,
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Failed to fetch capabilities");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/content/advantages
router.get("/advantages", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(advantagesTable)
      .where(eq(advantagesTable.published, true))
      .orderBy(asc(advantagesTable.order));
    return res.json(
      rows.map((row) => ({
        id: row.id,
        number: row.number ?? null,
        title: row.title,
        intro: row.intro,
        paragraphs: row.paragraphs ?? [],
        bullets: row.bullets ?? [],
        closing: row.closing ?? null,
        order: row.order,
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Failed to fetch advantages");
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/content/settings
router.get("/settings", async (req, res) => {
  try {
    const rows = await db.select().from(siteSettingsTable).limit(1);
    if (rows.length === 0) {
      return res.status(404).json({ error: "Site settings not found" });
    }
    const row = rows[0];
    return res.json({
      companyName: row.companyName,
      companyTagline: row.companyTagline,
      phone: row.phone,
      email: row.email,
      address: row.address ?? null,
      logoUrl: row.logoUrl ?? null,
      whatsapp: row.whatsapp ?? null,
      workingHours: row.workingHours ?? null,
      footerDescription: row.footerDescription ?? null,
      copyrightText: row.copyrightText ?? null,
      socialLinks: row.socialLinks ?? [],
      showPrivacyPolicy: row.showPrivacyPolicy,
      showTerms: row.showTerms,
      showSocialLinks: row.showSocialLinks,
      preloaderLabel: row.preloaderLabel ?? null,
      ctaHeadline: row.ctaHeadline ?? null,
      ctaDescription: row.ctaDescription ?? null,
      ctaButtonText: row.ctaButtonText ?? null,
      ctaSuccessMessage: row.ctaSuccessMessage ?? null,
      ctaBackgroundImage: row.ctaBackgroundImage ?? null,
      seoTitle: row.seoTitle ?? null,
      seoDescription: row.seoDescription ?? null,
      seoOgImage: row.seoOgImage ?? null,
      seoSiteUrl: row.seoSiteUrl ?? null,
      seoKeywords: row.seoKeywords ?? null,
      gaMeasurementId: row.gaMeasurementId ?? null,
      fbPixelId: row.fbPixelId ?? null,
      headScripts: row.headScripts ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch site settings");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
