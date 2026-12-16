import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-violet-50/50 py-20 sm:py-24 dark:bg-[#0b0915]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-amber-300">
            02 // Work Experience
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Professional journey, automation &amp; security testing.
          </h2>
        </motion.div>

        <div className="relative space-y-8 before:absolute before:top-4 before:bottom-4 before:left-5 before:hidden before:w-0.5 before:bg-gradient-to-b before:from-violet-500 before:via-fuchsia-500 before:to-amber-400 md:before:block">
          {experienceData.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative md:pl-14"
            >
              {/* Timeline dot */}
              <span className="absolute top-6 left-2.5 hidden h-5 w-5 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-violet-500 to-amber-400 shadow md:flex dark:border-[#0b0915]" />

              <SpotlightCard className="rounded-2xl border border-violet-500/20 bg-white p-6 shadow-sm transition-all hover:border-violet-400/60 hover:shadow-lg hover:shadow-violet-500/10 sm:p-7 dark:bg-[#100e1c]">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
                        <Briefcase className="h-3.5 w-3.5" />
                        {exp.type}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <Calendar className="h-3.5 w-3.5" />
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-sm font-semibold text-amber-600 dark:text-amber-300">
                      <span>{exp.company}</span>
                      <span className="text-slate-400">•</span>
                      <span className="inline-flex items-center gap-1 font-normal text-slate-500 dark:text-slate-400">
                        <MapPin className="h-3.5 w-3.5" />
                        {exp.location}
                      </span>
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {exp.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-violet-500/10 pt-4">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800/80 dark:text-violet-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
