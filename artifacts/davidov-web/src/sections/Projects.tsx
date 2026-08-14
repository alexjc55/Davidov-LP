import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { useListProjects } from '@workspace/api-client-react';
import type { Project } from '@workspace/api-client-react';

// Editorial / architectural portfolio listing.
// Data comes from the API (projects table) — nothing is hard-coded.

const MIN_PROJECTS_FOR_FILTERS = 4;

function ProjectCard({ project, index }: { project: Project; index: number }) {
  // Editorial rhythm: alternate large and small compositions
  const isLarge = index % 3 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1 }}
      className={isLarge ? 'md:col-span-2' : 'md:col-span-1'}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group block focus-visible:outline-2 focus-visible:outline-[#F5B400]"
      >
        <div className={`relative overflow-hidden bg-[#141414] ${isLarge ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
          {project.coverImage ? (
            <img
              src={project.coverImage}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[repeating-linear-gradient(-45deg,transparent,transparent_10px,rgba(255,255,255,0.04)_10px,rgba(255,255,255,0.04)_11px)]">
              <span className="font-mono text-[10px] tracking-[0.25em] text-white/25 uppercase">
                No cover
              </span>
            </div>
          )}
          {/* Number tag */}
          <div className="absolute top-0 right-0 bg-[#0A0A0A] px-4 py-2 font-mono text-[11px] tracking-[0.2em] text-[#F5B400]">
            PROJECT {String(index + 1).padStart(2, '0')}
          </div>
        </div>

        <div className="pt-5 flex items-start justify-between gap-6">
          <div>
            <h3 className="text-white text-[20px] md:text-[24px] font-black leading-tight group-hover:text-[#F5B400] transition-colors duration-300">
              {project.title}
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-white/45 font-medium">
              <span>{project.category}</span>
              {project.projectType && <span>· {project.projectType}</span>}
              {project.location && <span>· {project.location}</span>}
              {project.year != null && <span className="font-mono">· {project.year}</span>}
            </div>
          </div>
          <span
            className="flex-none mt-1 w-9 h-9 border border-white/20 flex items-center justify-center text-white/50 group-hover:bg-[#F5B400] group-hover:border-[#F5B400] group-hover:text-[#0A0A0A] transition-all duration-300"
            aria-hidden="true"
          >
            ←
          </span>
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
    <section id="projects" className="bg-[#0A0A0A] py-24 lg:py-32 overflow-hidden" dir="rtl">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-14 lg:mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-sm text-[#F5B400] tracking-[0.2em]">{'{ 05 }'}</span>
            <span className="w-12 h-px bg-[#F5B400]" />
            <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-white/40">
              SELECTED WORKS
            </span>
          </div>
          <h2 className="text-[36px] md:text-[52px] font-black text-white leading-[1.05]">
            פרויקטים נבחרים
          </h2>
          <p className="mt-4 text-white/50 text-[16px] md:text-[18px] font-medium max-w-xl">
            פרויקטים שבוצעו משלב התכנון ועד להתקנה.
          </p>
        </motion.div>

        {/* Filters — only when there is a real basis for them */}
        {showFilters && (
          <div className="mb-12 flex flex-wrap gap-2">
            {[null, ...categories].map((cat) => (
              <button
                key={cat ?? '__all'}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-[13px] font-bold border transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5B400] ${
                  filter === cat
                    ? 'bg-[#F5B400] border-[#F5B400] text-[#0A0A0A]'
                    : 'border-white/20 text-white/60 hover:border-[#F5B400] hover:text-white'
                }`}
              >
                {cat ?? 'הכול'}
              </button>
            ))}
          </div>
        )}

        {/* Grid / empty state */}
        {isLoading ? null : visible.length === 0 ? (
          <div className="border border-white/10 py-20 px-8 text-center">
            <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#F5B400] mb-4">
              PORTFOLIO — IN PREPARATION
            </div>
            <p className="text-white/60 text-[17px] font-medium max-w-md mx-auto leading-relaxed">
              תיק הפרויקטים נמצא בהכנה. פרויקטים נבחרים של החברה יוצגו כאן בקרוב.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
            {visible.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
