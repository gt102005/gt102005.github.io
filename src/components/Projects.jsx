import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderGit2, ExternalLink, Github, Building2, Sparkles } from 'lucide-react';
import { projectCategories, projectsData } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter(
          (p) => p.category === activeCategory || p.tags.includes(activeCategory)
        );

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-amber-300">
              03 // Featured Projects
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Full-stack apps, automation &amp; security systems.
            </h2>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Showing <span className="font-semibold text-violet-600 dark:text-amber-300">{filteredProjects.length}</span> of {projectsData.length} projects
          </p>
        </motion.div>

        {/* Animated Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? 'text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-violet-500/10 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-amber-500 shadow-md shadow-violet-500/25"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -5 }}
              >
                <SpotlightCard className="group flex h-full flex-col justify-between rounded-2xl border border-violet-500/20 bg-white p-6 shadow-sm transition-all hover:border-amber-400/70 hover:shadow-xl hover:shadow-violet-500/10 dark:bg-[#100e1c]">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="rounded-xl bg-violet-500/10 p-2.5 text-violet-600 dark:text-amber-300">
                          {project.kind.includes('Enterprise') ? (
                            <Building2 className="h-5 w-5" />
                          ) : (
                            <FolderGit2 className="h-5 w-5" />
                          )}
                        </div>
                        <span className="rounded-full border border-violet-500/20 bg-violet-500/5 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:text-violet-200">
                          {project.kind}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} GitHub`}
                            className="rounded-lg border border-violet-500/20 p-2 text-slate-600 transition hover:border-amber-400 hover:text-amber-500 dark:text-slate-300"
                          >
                            <Github className="h-4 w-4" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} Live Demo`}
                            className="rounded-lg border border-violet-500/20 p-2 text-slate-600 transition hover:border-amber-400 hover:text-amber-500 dark:text-slate-300"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>

                    <h3 className="font-display mt-4 text-lg font-bold text-slate-900 transition-colors group-hover:text-violet-600 sm:text-xl dark:text-white dark:group-hover:text-amber-300">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400"
                        >
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-violet-500/10 pt-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800/90 dark:text-violet-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
