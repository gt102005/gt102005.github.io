import { motion } from 'framer-motion';
import { GraduationCap, Award, MapPin, Calendar } from 'lucide-react';
import { educationData, achievementsData } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-amber-300">
            05 // Education &amp; Credentials
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Academic foundation, scholarships &amp; certifications.
          </h2>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Education Column */}
          <div className="space-y-4 lg:col-span-6">
            <h3 className="font-display mb-4 flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
              <GraduationCap className="h-5 w-5 text-violet-500" />
              Education Timeline
            </h3>

            {educationData.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ x: 4 }}
              >
                <SpotlightCard className="rounded-2xl border border-violet-500/20 bg-white p-5 shadow-sm transition-all hover:border-violet-400/60 dark:bg-[#100e1c]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-violet-500/10 px-3 py-1 font-mono text-xs font-semibold text-violet-700 dark:text-violet-300">
                      {edu.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <Calendar className="h-3.5 w-3.5" />
                      {edu.period}
                    </span>
                  </div>

                  <h4 className="font-display mt-3 text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                    {edu.degree}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-amber-600 dark:text-amber-300">
                    {edu.institution}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-violet-500/10 pt-3 text-xs">
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5" />
                      {edu.location}
                    </span>
                    <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                      {edu.score}
                    </span>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          {/* Achievements & Certifications Column */}
          <div className="space-y-4 lg:col-span-6">
            <h3 className="font-display mb-4 flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
              <Award className="h-5 w-5 text-amber-500" />
              Achievements &amp; Certifications
            </h3>

            <div className="grid gap-4">
              {achievementsData.map((ach, idx) => (
                <motion.div
                  key={ach.title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ x: -4 }}
                >
                  <SpotlightCard className="rounded-2xl border border-violet-500/20 bg-white p-5 shadow-sm transition-all hover:border-amber-400/60 dark:bg-[#100e1c]">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                          {ach.title}
                        </h4>
                        <p className="text-xs font-semibold text-violet-600 dark:text-violet-300">
                          {ach.issuer}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                        {ach.tag}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                      {ach.detail}
                    </p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
