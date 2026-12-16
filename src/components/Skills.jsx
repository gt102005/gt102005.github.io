import { motion } from 'framer-motion';
import { ShieldAlert, Bug, Lock, Terminal } from 'lucide-react';
import { skillGroups } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

const accentStyles = {
  violet: 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  amber: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  cyan: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
  rose: 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300',
  fuchsia: 'border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300',
};

const burpSteps = [
  {
    icon: Terminal,
    title: 'Proxy Intercept',
    detail: 'Intercept live HTTP/HTTPS traffic & map hidden endpoints, cookies, and role parameters.',
  },
  {
    icon: Bug,
    title: 'Repeater & Intruder',
    detail: 'Manipulate tokens, IDs, and payloads to test SQLi, XSS, CSRF, and IDOR / Broken Access Control.',
  },
  {
    icon: Lock,
    title: 'PoC & Remediation',
    detail: 'Log reproducible risk-rated findings in JIRA, collaborate on fixes, and re-test session & auth defenses.',
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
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
            04 // Technical Skills
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Full-spectrum engineering &amp; security toolkit.
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
            >
              <SpotlightCard className="h-full rounded-2xl border border-violet-500/20 bg-white p-6 shadow-sm transition-all hover:border-violet-400/60 hover:shadow-md dark:bg-[#100e1c]">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {group.title}
                  </h3>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                      accentStyles[group.accent] || accentStyles.violet
                    }`}
                  >
                    {group.skills.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-violet-400/60 hover:text-violet-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-amber-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Focused Burp Suite Security Testing Callout */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10 rounded-2xl border border-rose-500/25 bg-gradient-to-br from-rose-500/5 via-white to-violet-500/5 p-6 shadow-sm sm:p-7 dark:from-rose-950/20 dark:via-[#100e1c] dark:to-violet-950/20"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-rose-500/15 p-2.5 text-rose-500 dark:text-rose-400">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Application Security Testing with Burp Suite
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Manual &amp; semi-automated OWASP Top 10 verification on enterprise payment &amp; tax apps
                </p>
              </div>
            </div>
            <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 font-mono text-xs font-semibold text-rose-600 dark:text-rose-300">
              OWASP Top 10
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {burpSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="rounded-xl border border-violet-500/15 bg-white/80 p-4 dark:bg-slate-900/60"
                >
                  <div className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <Icon className="h-4 w-4 text-rose-500 dark:text-amber-300" />
                    {step.title}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {step.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
