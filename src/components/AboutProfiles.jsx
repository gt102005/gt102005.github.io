import { motion } from 'framer-motion';
import { ExternalLink, Layers, ShieldAlert, Cpu, Globe } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

function PlatformIcon({ id }) {
  if (id === 'github') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    );
  }
  if (id === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }
  if (id === 'leetcode') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M13.483 0a1.374 1.374 0 00-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 00-1.209 2.104 5.35 5.35 0 00-.125.513 5.527 5.527 0 00.062 2.362 5.83 5.83 0 00.349 1.017 5.938 5.938 0 001.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 00-1.951-.003l-2.396 2.392a3.021 3.021 0 01-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 01.066-.523 2.545 2.545 0 01.619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 00-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0013.483 0zm-2.866 12.815a1.38 1.38 0 00-1.38 1.382 1.38 1.38 0 001.38 1.382H20.79a1.38 1.38 0 001.38-1.382 1.38 1.38 0 00-1.38-1.382z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
      <path d="M21.45 14.315c-.143.28-.334.532-.565.745a3.691 3.691 0 01-1.104.565 4.716 4.716 0 01-1.388.198 4.49 4.49 0 01-1.762-.348 4.212 4.212 0 01-1.425-.98 4.652 4.652 0 01-.955-1.522A5.367 5.367 0 0114 10.97c0-.735.125-1.414.374-2.036a4.756 4.756 0 011.048-1.608 4.773 4.773 0 011.611-1.053A5.21 5.21 0 0119.1 5.9c.712 0 1.352.118 1.92.353.568.235 1.036.57 1.404 1.005l-1.503 1.464a2.456 2.456 0 00-.779-.559 2.38 2.38 0 00-.968-.187c-.41 0-.786.077-1.126.23a2.62 2.62 0 00-.868.645 2.94 2.94 0 00-.558.972 3.553 3.553 0 00-.198 1.21c0 .442.067.854.2 1.236.135.382.327.711.577.988.25.276.554.493.911.65.357.157.76.235 1.209.235.424 0 .802-.066 1.135-.198.333-.132.607-.314.822-.546v-.994h-2.104V11.35h4.212v2.965zm-10.9 0a3.58 3.58 0 01-.565.745 3.69 3.69 0 01-1.104.565 4.716 4.716 0 01-1.388.198 4.49 4.49 0 01-1.762-.348 4.212 4.212 0 01-1.425-.98 4.652 4.652 0 01-.955-1.522A5.367 5.367 0 013.1 10.97c0-.735.125-1.414.374-2.036a4.756 4.756 0 011.048-1.608A4.773 4.773 0 016.133 6.273 5.21 5.21 0 018.2 5.9c.712 0 1.352.118 1.92.353.568.235 1.036.57 1.404 1.005L10.02 8.722a2.456 2.456 0 00-.779-.559 2.38 2.38 0 00-.968-.187c-.41 0-.786.077-1.126.23a2.62 2.62 0 00-.868.645 2.94 2.94 0 00-.558.972 3.553 3.553 0 00-.198 1.21c0 .442.067.854.2 1.236.135.382.327.711.577.988.25.276.554.493.911.65.357.157.76.235 1.209.235.424 0 .802-.066 1.135-.198.333-.132.607-.314.822-.546v-.994H8.27V11.35h4.212v2.965z" />
    </svg>
  );
}

const pillars = [
  {
    icon: Globe,
    title: 'Full Stack Engineering',
    desc: 'React 19, Next.js, JavaScript, Node.js, Django, and FastAPI with clean RBAC-authenticated REST APIs.',
  },
  {
    icon: Layers,
    title: 'Multi-Framework Automation',
    desc: 'End-to-end quality engineering across 3+ automation frameworks: Playwright, Selenium WebDriver, TestNG & Vitest.',
  },
  {
    icon: ShieldAlert,
    title: 'Security Testing (Burp Suite)',
    desc: 'HTTP request interception & tampering via Proxy, Repeater & Intruder to validate OWASP Top 10 defenses (SQLi, XSS, IDOR).',
  },
  {
    icon: Cpu,
    title: 'AI & Backend Search',
    desc: 'FastAPI search pipelines with PostgreSQL, NLP extraction, LLM pentesting automation, and Docker orchestration.',
  },
];

export default function AboutProfiles() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-amber-300">
            01 // About &amp; Profiles
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Engineering reliable software from API to UI to security.
          </h2>
        </motion.div>

        {/* Engineering Pillars */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
              >
                <SpotlightCard className="group h-full rounded-2xl border border-violet-500/20 bg-white p-5 shadow-sm transition-all hover:border-violet-400/60 hover:shadow-lg hover:shadow-violet-500/10 dark:bg-[#100e1c]">
                  <div className="mb-4 inline-flex rounded-xl bg-violet-500/10 p-3 text-violet-600 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 dark:text-amber-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.desc}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Coding & Social Profiles */}
        <div className="mt-14">
          <div className="mb-6">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Coding &amp; Developer Profiles
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Explore my repositories, DSA practice, and professional network.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profileData.socialLinks.map((profile, idx) => (
              <motion.a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                whileHover={{ y: -5 }}
              >
                <SpotlightCard className="group flex h-full flex-col justify-between rounded-2xl border border-violet-500/20 bg-white p-5 transition-all hover:border-amber-400/70 hover:shadow-lg hover:shadow-violet-500/10 dark:bg-[#100e1c]">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-800 transition-colors group-hover:bg-gradient-to-br group-hover:from-violet-600 group-hover:to-amber-500 group-hover:text-white dark:bg-slate-800/80 dark:text-slate-100">
                        <PlatformIcon id={profile.id} />
                      </div>
                      <ExternalLink className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-400" />
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {profile.name}
                      </h4>
                      <span className="rounded-full bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-violet-700 dark:text-violet-300">
                        {profile.badge}
                      </span>
                    </div>

                    <p className="mt-1 font-mono text-xs font-medium text-amber-600 dark:text-amber-300">
                      {profile.handle}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {profile.description}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
