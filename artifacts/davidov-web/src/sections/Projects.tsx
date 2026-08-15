import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { useListProjects } from '@workspace/api-client-react';
import type { Project } from '@workspace/api-client-react';

// { 08 } — Engineering portfolio. Editorial, image-led asymmetric grid.
// Clicking a project opens the full case-study page (/projects/:slug).
// No invented content: placeholder titles ("פרויקט NN") are never shown as
// the main title — the project type (category) is shown instead.

const MIN_PROJECTS_FOR_FILTERS = 4;
const PLACEHOLDER_TITLE = /^פרויקט\s*\d+$/;

export function displayTitle(p: Project): string {
  return PLACEHOLDER_TITLE.test(p.title.trim()) ? p.category : p.title;
}

function ProjectCard({
  project,
  index,
  large,
}: {
  project: Project;
  index: number;
  large: boolean;
}) {
  const title = displayTitle(project);
  const showCategoryLine = title !== project.category;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.07 }}
      className={large ? 'md:col-span-2' : ''}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group block w-full text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5B400]"
      >
        <div className={`relative overflow-hidden bg-[#141414] ${large ? 'aspect-[16/9] md:aspect-[21/10]' : 'aspect-[4/3]'}`}>
          {project.coverImage ? (
            <img
              src={project.coverImage}
              alt={title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[repeating-linear-gradient(-45deg,transparent,transparent_10px,rgba(255,255,255,0.04)_10px,rgba(255,255,255,0.04)_11px)]">
              <span className="font-mono text-[10px] tracking-[0.25em] text-white/25 uppercase">NO IMAGE</span>
            </div>
          )}

          {/* Number — small technical metadata, not a title */}
          <div className="absolute top-0 right-0 bg-[#0A0A0A] px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-[#F5B400]">
            {String(index + 1).padStart(2, '0')}
          </div>

          {/* Technical drawings marker — only when they really exist */}
          {(project.technicalDrawings?.length ?? 0) > 0 && (
            <div className="absolute bottom-0 right-0 bg-[#0A0A0A]/85 px-3 py-1.5 font-mono text-[9px] tracking-[0.2em] text-white/60 uppercase">
              + TECHNICAL DRAWINGS
            </div>
          )}

          {/* Hover veil */}
          <div className="absolute inset-0 bg-[#0A0A0A]/0 group-hover:bg-[#0A0A0A]/35 transition-colors duration-500 flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[#F5B400] text-[#0A0A0A] font-bold text-[12px] px-4 py-2">
              צפייה בפרויקט
            </span>
          </div>
        </div>

        <div className="pt-4 border-b border-[#0A0A0A]/10 pb-4">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className={`text-[#0A0A0A] font-black leading-tight group-hover:text-[#B8890A] transition-colors duration-300 ${large ? 'text-[19px] md:text-[22px]' : 'text-[16px] md:text-[18px]'}`}>
              {title}
            </h3>
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#0A0A0A]/40 uppercase flex-none">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
          <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-[#0A0A0A]/50 font-medium">
            {showCategoryLine && <span>{project.category}</span>}
            {project.projectType && <span>{project.projectType}</span>}
            {project.location && <span>{project.location}</span>}
          </div>
          {project.shortDescription && (
            <p className="mt-2 text-[14px] text-[#0A0A0A]/60 leading-relaxed max-w-2xl">
              {project.shortDescription}
            </p>
          )}
        </div>
      </Link>
    </motion.article>
  );
}

export function Projects() {
  const { data: projects = [], isLoading } = useListProjects();
  const [filter, setFilter] = useState<string | null>(null);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    return [...counts.keys()];
  }, [projects]);

  const showFilters = projects.length >= MIN_PROJECTS_FOR_FILTERS && categories.length >= 2;
  const visible = filter ? projects.filter((p) => p.category === filter) : projects;

  return (
    <section id="projects" className="bg-[#F5F5F3] py-20 lg:py-28 overflow-hidden" dir="rtl">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-12 lg:mb-16"
        >
          <div className="flex items-center gap-4 mb-5">
            <span className="font-mono text-sm text-[#F5B400] tracking-[0.2em]">{'{ 08 }'}</span>
            <span className="w-12 h-px bg-[#F5B400]" />
            <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#0A0A0A]/40">
              ENGINEERING PORTFOLIO
            </span>
          </div>
          <h2 className="text-[34px] md:text-[46px] font-black text-[#0A0A0A] leading-[1.05]">
            פרויקטים
          </h2>
          <p className="mt-4 text-[16px] md:text-[18px] text-[#0A0A0A]/60 font-medium max-w-2xl leading-relaxed">
            פרויקטים שתוכננו, יוצרו והותקנו על ידי DAVIDOV & CO LTD — מהשרטוט ועד למסירה בשטח.
          </p>
        </motion.div>

        {/* Filters — only when there is a real basis for them */}
        {showFilters && (
          <div className="mb-10 flex flex-wrap gap-2">
            {[null, ...categories].map((cat) => (
              <button
                key={cat ?? '__all'}
                type="button"
                onClick={() => setFilter(cat)}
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

        {/* Asymmetric editorial grid: 01 large → 02+03 small → 04 large → ... */}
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
            {visible.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} large={i % 3 === 0} />
            ))}
          </div>
        )}

        {/* Small, quiet CTA — leads to the contact section */}
        {visible.length > 0 && (
          <div className="mt-14 flex items-center gap-5">
            <span className="text-[15px] md:text-[16px] font-bold text-[#0A0A0A]">
              יש לכם פרויקט דומה?
            </span>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.2em] uppercase text-[#B8890A] border-b border-[#B8890A]/50 pb-0.5 hover:text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors"
            >
              בואו נדבר
              <span aria-hidden="true">←</span>
            </a>
            <span className="flex-1 h-px bg-[#0A0A0A]/10 hidden md:block" />
          </div>
        )}
      </div>
    </section>
  );
}
