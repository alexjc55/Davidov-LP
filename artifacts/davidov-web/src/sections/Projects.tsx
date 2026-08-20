import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useListProjects } from '@workspace/api-client-react';
import type { Project } from '@workspace/api-client-react';

// Compact portfolio grid. Clicking a project opens an inline overlay —
// no navigation away from the page. Data comes from the API (projects table).

const MIN_PROJECTS_FOR_FILTERS = 4;

type Drawing = NonNullable<Project['technicalDrawings']>[number];

function PdfViewer({ drawing, onClose }: { drawing: Drawing; onClose: () => void }) {
  const viewerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
      if (e.key === 'Tab' && viewerRef.current) {
        const focusables = viewerRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const current = document.activeElement;
        if (e.shiftKey && (current === first || !viewerRef.current.contains(current))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (current === last || !viewerRef.current.contains(current))) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      opener?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      ref={viewerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[120] bg-black/90 flex flex-col p-3 md:p-6"
      onClick={onClose}
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label={drawing.title}
    >
      <div
        className="flex items-center justify-between gap-4 mb-3 flex-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-[12px] md:text-[10px] tracking-[0.2em] text-[#F5B400] uppercase flex-none whitespace-nowrap">
            {drawing.type === 'pdf' ? 'PDF' : 'IMG'}
          </span>
          <span className="text-white font-bold text-[16px] md:text-[15px] truncate">{drawing.title}</span>
        </div>
        <div className="flex items-center gap-2 flex-none">
          <a
            href={drawing.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex h-10 items-center border border-white/20 px-4 font-mono text-[10px] tracking-[0.2em] text-white/70 uppercase hover:border-[#F5B400] hover:text-[#F5B400] transition-colors"
          >
            Open ↗
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגירה"
            autoFocus
            className="w-10 h-10 border border-white/20 text-white/70 hover:bg-[#F5B400] hover:border-[#F5B400] hover:text-[#0A0A0A] transition-colors cursor-pointer text-lg"
          >
            ✕
          </button>
        </div>
      </div>
      <div className="flex-1 min-h-0 bg-[#141414]" onClick={(e) => e.stopPropagation()}>
        {drawing.type === 'pdf' ? (
          <iframe src={drawing.url} title={drawing.title} className="w-full h-full border-0" />
        ) : (
          <img src={drawing.url} alt={drawing.title} className="w-full h-full object-contain" />
        )}
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const images = useMemo(() => {
    const list = project.gallery?.length ? project.gallery : project.coverImage ? [project.coverImage] : [];
    return list;
  }, [project]);
  const [active, setActive] = useState(0);
  const [openDrawing, setOpenDrawing] = useState<Drawing | null>(null);
  const drawings = project.technicalDrawings ?? [];
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const drawingOpenRef = useRef(false);
  drawingOpenRef.current = openDrawing != null;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const previousBodyOverflow = document.body.style.overflow;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      // While the drawing viewer (nested dialog) is open, it owns the keyboard.
      if (drawingOpenRef.current) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') setActive((a) => (a + 1) % Math.max(images.length, 1));
      if (e.key === 'ArrowRight') setActive((a) => (a - 1 + images.length) % Math.max(images.length, 1));
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const current = document.activeElement;
        if (e.shiftKey && (current === first || !dialogRef.current.contains(current))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (current === last || !dialogRef.current.contains(current))) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousBodyOverflow;
      opener?.focus();
    };
  }, [images.length, onClose]);

  // Drawings block — rendered above photos when the project is drawings-first.
  const drawingsBlock =
    drawings.length > 0 ? (
          <div className="px-5 md:px-8 py-5 border-t border-white/10">
            <div className="font-mono text-[11px] md:text-[10px] tracking-[0.1em] md:tracking-[0.25em] uppercase text-white/40 mb-3">
              TECHNICAL DRAWINGS — שרטוטים טכניים
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {drawings.map((d) => (
                <button
                  key={d.url}
                  type="button"
                  onClick={() => setOpenDrawing(d)}
                  className="group text-right border border-white/10 hover:border-[#F5B400] transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5B400]"
                >
                  <div className="relative aspect-[4/3] bg-white overflow-hidden">
                    {d.preview ? (
                      <img
                        src={d.preview}
                        alt={d.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#141414]">
                        <span className="font-mono text-[11px] tracking-[0.25em] text-white/40 uppercase">
                          {d.type === 'pdf' ? 'PDF' : 'IMG'}
                        </span>
                      </div>
                    )}
                    <div className="absolute top-0 left-0 bg-[#0A0A0A] px-2 py-1 font-mono text-[11px] md:text-[9px] tracking-[0.2em] text-[#F5B400] uppercase whitespace-nowrap">
                      {d.type === 'pdf' ? 'PDF' : 'IMG'}
                    </div>
                  </div>
                  <div className="px-3 py-2 flex items-center justify-between gap-2">
                    <span className="text-white/80 text-[14px] md:text-[13px] font-bold group-hover:text-[#F5B400] transition-colors truncate">
                      {d.title}
                    </span>
                    <span className="font-mono text-[12px] md:text-[10px] text-white/40 flex-none">↗</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
    ) : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <motion.div
        ref={dialogRef}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.25 }}
        className="relative bg-[#0F0F0F] border border-white/10 w-full max-w-4xl max-h-[90vh] overflow-y-auto overscroll-contain"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#0F0F0F] border-b border-white/10 px-5 md:px-8 py-4 flex items-center justify-between gap-4">
          <div>
            <div className="font-mono text-[10px] tracking-[0.25em] text-[#F5B400] uppercase mb-1">
              {project.category}
            </div>
            <h3 className="text-white text-[20px] md:text-[24px] font-black leading-tight">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="סגירה"
            className="flex-none w-10 h-10 border border-white/20 text-white/70 hover:bg-[#F5B400] hover:border-[#F5B400] hover:text-[#0A0A0A] transition-colors duration-300 cursor-pointer text-lg"
          >
            ✕
          </button>
        </div>

        {project.drawingsFirst && drawingsBlock}

        {/* Main image */}
        {images.length > 0 && (
          <div className="relative bg-[#141414]">
            <img
              src={images[active]}
              alt={`${project.title} — תמונה ${active + 1}`}
              className="w-full max-h-[52vh] object-contain"
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActive((a) => (a + 1) % images.length)}
                  aria-label="הבא"
                  className="absolute top-1/2 -translate-y-1/2 left-3 w-10 h-10 bg-[#0A0A0A]/80 border border-white/20 text-white hover:bg-[#F5B400] hover:text-[#0A0A0A] transition-colors cursor-pointer"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setActive((a) => (a - 1 + images.length) % images.length)}
                  aria-label="הקודם"
                  className="absolute top-1/2 -translate-y-1/2 right-3 w-10 h-10 bg-[#0A0A0A]/80 border border-white/20 text-white hover:bg-[#F5B400] hover:text-[#0A0A0A] transition-colors cursor-pointer"
                >
                  →
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#0A0A0A]/80 px-3 py-1 font-mono text-[11px] text-white/70 tracking-widest">
                  {String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                </div>
              </>
            )}
          </div>
        )}

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="flex gap-2 px-5 md:px-8 py-4 overflow-x-auto">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`תמונה ${i + 1}`}
                className={`flex-none w-20 h-14 overflow-hidden border cursor-pointer transition-colors ${
                  i === active ? 'border-[#F5B400]' : 'border-white/10 hover:border-white/40'
                }`}
              >
                <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Meta + description */}
        {(project.shortDescription || project.location || project.year != null) && (
          <div className="px-5 md:px-8 py-4 border-t border-white/10">
            {project.shortDescription && (
              <p className="text-white/70 text-[15px] leading-relaxed mb-2">{project.shortDescription}</p>
            )}
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-white/45 font-medium">
              {project.location && <span className="break-words">{project.location}</span>}
              {project.year != null && <span className="font-mono whitespace-nowrap">{project.year}</span>}
            </div>
          </div>
        )}

        {!project.drawingsFirst && drawingsBlock}
      </motion.div>

      <AnimatePresence>
        {openDrawing && <PdfViewer drawing={openDrawing} onClose={() => setOpenDrawing(null)} />}
      </AnimatePresence>
    </motion.div>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  // drawingsFirst: the drawing preview is the primary card visual (fallback to photo).
  const drawingPreview = project.technicalDrawings
    ?.map((d) => d.preview || (d.type === 'image' ? d.url : null))
    .find(Boolean) ?? undefined;
  const photo = project.coverImage || project.gallery?.[0];
  const cardImage = project.drawingsFirst ? drawingPreview || photo : photo || drawingPreview;
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
    >
      <button
        type="button"
        onClick={onOpen}
        className="group block w-full text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5B400]"
      >
        <div className="relative overflow-hidden bg-[#141414] aspect-[4/3] border border-[#0A0A0A]/15 group-hover:border-[#F5B400] transition-colors duration-300">
          {cardImage ? (
            <img
              src={cardImage}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[repeating-linear-gradient(-45deg,transparent,transparent_10px,rgba(255,255,255,0.04)_10px,rgba(255,255,255,0.04)_11px)]">
              <span className="font-mono text-[10px] tracking-[0.25em] text-white/25 uppercase">No cover</span>
            </div>
          )}
          <div className="absolute top-0 right-0 bg-[#0A0A0A] px-3 py-1.5 font-mono text-[12px] md:text-[10px] tracking-[0.2em] text-[#F5B400] whitespace-nowrap">
            {String(index + 1).padStart(2, '0')}
          </div>
          {/* Hover veil */}
          <div className="absolute inset-0 bg-[#0A0A0A]/0 group-hover:bg-[#0A0A0A]/30 transition-colors duration-500 flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[#F5B400] text-[#0A0A0A] font-bold text-[12px] px-4 py-2">
              צפייה בפרויקט
            </span>
          </div>
        </div>
        <div className="pt-3 flex items-baseline justify-between gap-3">
          <h3 className="text-[#0A0A0A] text-[15px] md:text-[16px] font-black leading-tight group-hover:text-[#B8890A] transition-colors duration-300 break-words flex-1">
            {project.title}
          </h3>
          <span className="text-[13px] md:text-[12px] text-[#0A0A0A]/45 font-medium truncate flex-none">{project.category}</span>
        </div>
      </button>
    </motion.article>
  );
}

export function Projects() {
  const { data: projects = [], isLoading } = useListProjects();
  const [filter, setFilter] = useState<string | null>(null);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  // When a project's only drawing is a single PDF, the card opens it directly.
  const [directDrawing, setDirectDrawing] = useState<Drawing | null>(null);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    return [...counts.keys()];
  }, [projects]);

  const showFilters = projects.length >= MIN_PROJECTS_FOR_FILTERS && categories.length >= 2;
  const visible = filter ? projects.filter((p) => p.category === filter) : projects;
  const openProject = openSlug ? projects.find((p) => p.slug === openSlug) ?? null : null;

  return (
    <section id="projects" className="bg-[#F5F5F3] py-16 lg:py-20 overflow-hidden" dir="rtl">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-10 lg:mb-12"
        >
          <div className="flex items-center gap-4 mb-4 font-mono text-sm text-[#F5B400] tracking-[0.2em] flex-wrap">
            <span className="whitespace-nowrap flex-none">{'{ 08 }'}</span>
            <span className="w-8 md:w-12 h-px bg-[#F5B400] flex-none" />
            <span className="font-mono uppercase text-[#0A0A0A]/40">
              SELECTED WORKS
            </span>
          </div>
          <h2 className="text-[28px] md:text-[40px] font-black text-[#0A0A0A] leading-[1.05] break-words">
            פרויקטים נבחרים
          </h2>
        </motion.div>

        {/* Filters — only when there is a real basis for them */}
        {showFilters && (
          <div className="mb-8 flex flex-wrap gap-2">
            {[null, ...categories].map((cat) => (
              <button
                key={cat ?? '__all'}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setOpenSlug(null);
                }}
                className={`px-4 py-2 text-[13px] font-bold border transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5B400] ${
                  filter === cat
                    ? 'bg-[#F5B400] border-[#F5B400] text-[#0A0A0A]'
                    : 'border-[#0A0A0A]/20 text-[#0A0A0A]/60 hover:border-[#F5B400] hover:text-[#0A0A0A]'
                }`}
              >
                {cat ?? 'הכול'}
              </button>
            ))}
          </div>
        )}

        {/* Grid / empty state */}
        {isLoading ? null : visible.length === 0 ? (
          <div className="border border-[#0A0A0A]/10 py-16 px-8 text-center">
            <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#B8890A] mb-4">
              PORTFOLIO — IN PREPARATION
            </div>
            <p className="text-[#0A0A0A]/60 text-[17px] font-medium max-w-md mx-auto leading-relaxed">
              תיק הפרויקטים נמצא בהכנה. פרויקטים נבחרים של החברה יוצגו כאן בקרוב.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-8">
            {visible.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i}
                onOpen={() => {
                  const drawings = p.technicalDrawings ?? [];
                  const hasPhotos = (p.gallery?.length ?? 0) > 0 || Boolean(p.coverImage);
                  // Single PDF drawing and nothing else to browse → open the PDF right away.
                  if (drawings.length === 1 && drawings[0].type === 'pdf' && !hasPhotos) {
                    setDirectDrawing(drawings[0]);
                  } else {
                    setOpenSlug(p.slug);
                  }
                }}
              />
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {openProject && <ProjectModal project={openProject} onClose={() => setOpenSlug(null)} />}
        {directDrawing && <PdfViewer drawing={directDrawing} onClose={() => setDirectDrawing(null)} />}
      </AnimatePresence>
    </section>
  );
}
