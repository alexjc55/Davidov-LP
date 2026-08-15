// One-time idempotent migration: move hard-coded site content into the DB.
// Run from repo root: npx tsx lib/db/scripts/seed-cms.ts
import { db } from "../src/index";
import {
  capabilitiesTable,
  advantagesTable,
  lifecycleStepsTable,
  siteSettingsTable,
} from "../src/index";
import { eq } from "drizzle-orm";
import { DEFAULT_CAPABILITIES } from "../../../artifacts/davidov-web/src/data/capabilities";
import { DEFAULT_ADVANTAGES } from "../../../artifacts/davidov-web/src/data/advantages";
import { DEFAULT_LIFECYCLE_STEPS } from "../../../artifacts/davidov-web/src/data/lifecycle";

async function main() {
  // 1. Capabilities — insert only if empty (no duplicates on re-run)
  const caps = await db.select().from(capabilitiesTable);
  if (caps.length === 0) {
    await db.insert(capabilitiesTable).values(
      DEFAULT_CAPABILITIES.map((c, i) => ({
        title: c.he,
        labelEn: c.en,
        shortDescription: c.desc,
        image: c.img,
        order: i + 1,
        published: true,
      }))
    );
    console.log(`capabilities: inserted ${DEFAULT_CAPABILITIES.length}`);
  } else console.log(`capabilities: ${caps.length} rows exist, skipped`);

  // 2. Advantages — insert only if empty
  const advs = await db.select().from(advantagesTable);
  if (advs.length === 0) {
    await db.insert(advantagesTable).values(
      DEFAULT_ADVANTAGES.map((a, i) => ({
        number: a.id,
        title: a.title,
        intro: a.intro,
        paragraphs: a.paragraphs,
        bullets: a.bullets ?? [],
        closing: a.closing ?? null,
        order: i + 1,
        published: true,
      }))
    );
    console.log(`advantages: inserted ${DEFAULT_ADVANTAGES.length}`);
  } else console.log(`advantages: ${advs.length} rows exist, skipped`);

  // 3. Lifecycle — enrich existing rows (match by order); never delete
  const steps = await db.select().from(lifecycleStepsTable);
  for (const s of DEFAULT_LIFECYCLE_STEPS) {
    const existing = steps.find((r) => r.order === s.order);
    if (existing) {
      // Only fill rich fields if still empty; sync labels to current site text
      if ((existing.paragraphs ?? []).length === 0) {
        await db
          .update(lifecycleStepsTable)
          .set({
            labelHe: s.labelHe,
            labelEn: s.labelEn,
            paragraphs: s.paragraphs,
            bullets: s.bullets ?? [],
            closing: s.closing ?? null,
            updatedAt: new Date(),
          })
          .where(eq(lifecycleStepsTable.id, existing.id));
        console.log(`lifecycle: enriched step ${s.order} (${s.labelEn})`);
      }
    } else {
      await db.insert(lifecycleStepsTable).values({
        key: s.labelEn.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        labelHe: s.labelHe,
        labelEn: s.labelEn,
        order: s.order,
        paragraphs: s.paragraphs,
        bullets: s.bullets ?? [],
        closing: s.closing ?? null,
        isVisible: true,
      });
      console.log(`lifecycle: inserted step ${s.order}`);
    }
  }

  // 4. Site settings — fill new fields only when empty (keep placeholders)
  const [settings] = await db.select().from(siteSettingsTable).limit(1);
  if (settings) {
    const patch: Record<string, unknown> = {};
    if (!settings.preloaderLabel) patch.preloaderLabel = "ENGINEERING / FABRICATION / EXECUTION";
    if (!settings.ctaHeadline) patch.ctaHeadline = "יש לכם פרויקט?\nבואו נדבר.";
    if (!settings.ctaDescription)
      patch.ctaDescription = "שלחו לנו פרטים ראשוניים על הפרויקט.\nהצוות שלנו יבחן את הבקשה ויחזור אליכם להמשך.";
    if (!settings.ctaButtonText) patch.ctaButtonText = "שלחו את פרטי הפרויקט";
    if (!settings.ctaSuccessMessage)
      patch.ctaSuccessMessage = "תודה.\nפרטי הפרויקט התקבלו בהצלחה.";
    if (Object.keys(patch).length > 0) {
      patch.updatedAt = new Date();
      await db.update(siteSettingsTable).set(patch).where(eq(siteSettingsTable.id, settings.id));
      console.log(`site_settings: filled ${Object.keys(patch).length - 1} fields`);
    } else console.log("site_settings: nothing to fill");
  } else console.log("site_settings: no row found — skipped (will not invent data)");

  console.log("DONE");
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
