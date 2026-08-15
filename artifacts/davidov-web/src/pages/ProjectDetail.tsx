import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useParams } from 'wouter';
import { useGetProjectBySlug } from '@workspace/api-client-react';
import type { Project } from '@workspace/api-client-react';
import { Header } from '../sections/Header';
import { ContactStrip } from '../sections/ContactStrip';

// Case-study page for a single portfolio project.

type Drawing = Project['technicalDrawings'][number];

function SectionLabel({ num, en, he }: { num: string; en: string; he: string }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <span className="font-mono text-sm text-[#F5B400] tracking-[0.2em]">{`{ ${num} }`}</span>
      <span className="w-10 h-px bg-[#F5B400]" />
      <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#0A0A0A]/40">{en}</span>
      <span className="text-[15px] font-black text-[#0A0A0A]">{he}</span>
    </div>
  );
}

function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: { url: string; title?: string }[];
  index: number;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  const [zoomed, setZoomed] = useState(false);
  const item = items[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate((index + 1) % items.length);
      if (e.key === 'ArrowRight') onNavigate((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index, items.length, onClose, onNavigate]);

  if (!item) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-[#0A0A0A]/95 flex flex-col"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex items-center justify-between px-6 py-4 flex-none" dir="rtl">
        <span className="font-mono text-[12px] tracking-[0.2em] text-white/60">
          {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          {item.title ? <span className="text-white/80 mr-4 font-bold">{item.title}</span> : null}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="px-4 h-10 border border-white/25 text-white/80 font-mono text-[12px] hover:border-[#F5B400] hover:text-[#F5B400] transition-colors cursor-pointer"
          >
            {zoomed ? '−' : '+'} ZOOM
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגירה"
            className="w-10 h-10 border border-white/25 text-white/80 hover:border-[#F5B400] hover:text-[#F5B400] transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>
      </div>

      <div className={`flex-1 min-h-0 ${zoomed ? 'overflow-auto' : 'overflow-hidden flex items-center justify-center'} px-6 pb-4`}>
        <img
          src={item.url}
          alt={item.title ?? ''}
          onClick={() => setZoomed((z) => !z)}
          className={`${zoomed ? 'max-w-none w-[180%] md:w-[140%] cursor-zoom-out' : 'max-w-full max-h-full object-contain cursor-zoom-in mx-auto'}`}
        />
      </div>

      {items.length > 1 && (
        <div className="flex items-center justify-center gap-3 pb-6 flex-none">
          <button
            type="button"
            onClick={() => onNavigate((index + 1) % items.length)}
            aria-label="הבא"
            className="w-11 h-11 border border-white/25 text-white/80 hover:border-[#F5B400] hover:text-[#F5B400] transition-colors cursor-pointer"
          >
            →
          </button>
          <button
            type="button"
            onClick={() => onNavigate((index - 1 + items.length) % items.length)}
            aria-label="הקודם"
            className="w-11 h-11 border border-white/25 text-white/80 hover:border-[#F5B400] hover:text-[#F5B400] transition-colors cursor-pointer"
          >
            ←
          </button>
        </div>
      )}
    </motion.div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { data: project, isLoading, isError } = useGetProjectBySlug(slug ?? '');
  const [galleryIdx, setGalleryIdx] = useState<number | null>(null);
  const [drawingIdx, setDrawingIdx] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const facts: { label: string; value: string }[] = [];
  if (project) {
    if (project.location) facts.push({ label: 'מיקום', value: project.location });
    if (project.projectType) facts.push({ label: 'סוג מבנה', value: project.projectType });
    if (project.category) facts.push({ label: 'סוג העבודה', value: project.category });
    if (project.scope) facts.push({ label: 'היקף', value: project.scope });
    if (project.year != null) facts.push({ label: 'שנת ביצוע', value: String(project.year) });
  }

  const lifecycle: { num: string; en: string; he: string; text: string }[] = [];
  if (project?.planning) lifecycle.push({ num: '06', en: 'ENGINEERING', he: 'תכנון והנדסה', text: project.planning });
  if (project?.production) lifecycle.push({ num: '07', en: 'PRODUCTION', he: 'ייצור', text: project.production });
  if (project?.logistics) lifecycle.push({ num: '08', en: 'LOGISTICS', he: 'לוגיסטיקה', text: project.logistics });
  if (project?.installation) lifecycle.push({ num: '09', en: 'INSTALLATION', he: 'התקנה', text: project.installation });

  const imageDrawings: Drawing[] = project?.technicalDrawings.filter((d) => d.type === 'image') ?? [];
  const pdfDrawings: Drawing[] = project?.technicalDrawings.filter((d) => d.type === 'pdf') ?? [];
  // For drawings-first projects the cover photo joins the gallery below the drawings.
  const galleryImages: string[] =
    project?.drawingsFirst && project.coverImage
      ? [project.coverImage, ...project.gallery.filter((u) => u !== project.coverImage)]
      : project?.gallery ?? [];

  // Drawings section — shown at the top when the project is drawings-first.
  const drawingsSection =
    imageDrawings.length > 0 || pdfDrawings.length > 0 ? (
              <section>
                <SectionLabel num="10" en="TECHNICAL DRAWINGS" he="שרטוטים ומסמכים טכניים" />
                {imageDrawings.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {imageDrawings.map((d, i) => (
                      <button
                        key={d.url}
                        type="button"
                        onClick={() => setDrawingIdx(i)}
                        className="group text-right bg-white border border-[#0A0A0A]/10 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#F5B400]"
                      >
                        <div className="aspect-[16/10] overflow-hidden bg-[#F5F5F3]">
                          <img src={d.url} alt={d.title} loading="lazy" className="w-full h-full object-contain" />
                        </div>
                        <div className="px-5 py-4 flex items-center justify-between border-t border-[#0A0A0A]/10">
                          <span className="text-[14px] font-bold text-[#0A0A0A]">{d.title}</span>
                          <span className="font-mono text-[10px] tracking-[0.2em] text-[#0A0A0A]/40 group-hover:text-[#F5B400] transition-colors">
                            OPEN FULL SIZE
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                {pdfDrawings.length > 0 && (
                  <div className="mt-6 flex flex-col gap-2">
                    {pdfDrawings.map((d) => (
                      <a
                        key={d.url}
                        href={d.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between bg-white border border-[#0A0A0A]/10 px-5 py-4 hover:border-[#F5B400] transition-colors group"
                      >
                        <span className="text-[14px] font-bold text-[#0A0A0A]">{d.title}</span>
                        <span className="font-mono text-[10px] tracking-[0.2em] text-[#0A0A0A]/40 group-hover:text-[#F5B400] transition-colors">
                          PDF ↗
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </section>
    ) : null;

  return (
    <div className="bg-[#F5F5F3] min-h-screen" dir="rtl">
      <Header />

      {isLoading ? null : isError || !project ? (
        <div className="pt-48 pb-32 text-center px-6">
          <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#F5B400] mb-4">404 — PROJECT</div>
          <h1 className="text-[28px] font-black text-[#0A0A0A] mb-6">הפרויקט לא נמצא</h1>
          <Link href="/" className="inline-block px-6 py-3 bg-[#0A0A0A] text-white font-bold hover:bg-[#F5B400] hover:text-[#0A0A0A] transition-colors">
            חזרה לעמוד הראשי
          </Link>
        </div>
      ) : (
        <main>
          {/* 01 — Title */}
          <div className="bg-[#0A0A0A] pt-36 lg:pt-44 pb-16 lg:pb-20">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#F5B400] font-bold">CASE STUDY</span>
                <span className="w-10 h-px bg-white/20" />
                <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-white/40">{project.category}</span>
              </div>
              <h1 className="text-[36px] md:text-[56px] font-black text-white leading-[1.05] max-w-4xl">
                {project.title}
              </h1>
              {/* 02 — Short description */}
              {project.shortDescription && (
                <p className="mt-6 text-white/60 text-[17px] md:text-[19px] font-medium max-w-2xl leading-relaxed">
                  {project.shortDescription}
                </p>
              )}
            </div>
          </div>

          {/* Cover — for drawings-first projects the photo moves down to the gallery */}
          {!project.drawingsFirst && project.coverImage && (
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12 -mt-0">
              <img src={project.coverImage} alt={project.title} className="w-full aspect-[16/8] object-cover" />
            </div>
          )}

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-24 space-y-20 lg:space-y-28">
            {project.drawingsFirst && drawingsSection}

            {/* 03 — Facts */}
            {facts.length > 0 && (
              <section>
                <SectionLabel num="03" en="PROJECT DATA" he="נתוני פרויקט" />
                <dl className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 border border-[#0A0A0A]/10 bg-white">
                  {facts.map((f) => (
                    <div key={f.label} className="p-6 border-l border-b md:border-b-0 border-[#0A0A0A]/10 last:border-l-0">
                      <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#0A0A0A]/40 mb-2">{f.label}</dt>
                      <dd className="text-[16px] font-black text-[#0A0A0A]">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* Description */}
            {project.description && (
              <section className="max-w-3xl">
                <p className="text-[#0A0A0A]/70 text-[17px] md:text-[18px] leading-relaxed font-medium whitespace-pre-line">
                  {project.description}
                </p>
              </section>
            )}

            {/* 04 — Gallery */}
            {galleryImages.length > 0 && (
              <section>
                <SectionLabel num="04" en="GALLERY" he="גלריית הפרויקט" />
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {galleryImages.map((url, i) => (
                    <button
                      key={url + i}
                      type="button"
                      onClick={() => setGalleryIdx(i)}
                      className={`group relative overflow-hidden bg-[#141414] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#F5B400] ${i % 5 === 0 ? 'col-span-2 row-span-2 aspect-[4/3]' : 'aspect-[4/3]'}`}
                    >
                      <img
                        src={url}
                        alt={`${project.title} — תמונה ${i + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* 05 — Scope of DAVIDOV work */}
            {project.services.length > 0 && (
              <section>
                <SectionLabel num="05" en="SCOPE OF WORK" he="מה בוצע על ידי DAVIDOV & CO LTD" />
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 max-w-4xl">
                  {project.services.map((s) => (
                    <li key={s} className="flex items-start gap-3 text-[#0A0A0A]/75 text-[16px] font-medium leading-relaxed">
                      <span className="mt-[9px] w-[6px] h-[6px] rotate-45 bg-[#F5B400] flex-none" aria-hidden="true" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 06–09 — Lifecycle narrative */}
            {lifecycle.length > 0 && (
              <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {lifecycle.map((l) => (
                  <div key={l.num} className="bg-white border border-[#0A0A0A]/10 p-8">
                    <SectionLabel num={l.num} en={l.en} he={l.he} />
                    <p className="text-[#0A0A0A]/70 text-[15px] md:text-[16px] leading-relaxed font-medium whitespace-pre-line">
                      {l.text}
                    </p>
                  </div>
                ))}
              </section>
            )}

            {!project.drawingsFirst && drawingsSection}

            {/* Back */}
            <div>
              <Link
                href="/#projects"
                className="inline-flex items-center gap-3 px-6 py-3 bg-[#0A0A0A] text-white font-bold hover:bg-[#F5B400] hover:text-[#0A0A0A] transition-colors"
              >
                <span aria-hidden="true">→</span>
                חזרה לכל הפרויקטים
              </Link>
            </div>
          </div>

          <ContactStrip />
        </main>
      )}

      {/* Lightboxes */}
      <AnimatePresence>
        {project && galleryIdx !== null && (
          <Lightbox
            items={galleryImages.map((url) => ({ url }))}
            index={galleryIdx}
            onClose={() => setGalleryIdx(null)}
            onNavigate={setGalleryIdx}
          />
        )}
        {drawingIdx !== null && imageDrawings.length > 0 && (
          <Lightbox
            items={imageDrawings.map((d) => ({ url: d.url, title: d.title }))}
            index={drawingIdx}
            onClose={() => setDrawingIdx(null)}
            onNavigate={setDrawingIdx}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
