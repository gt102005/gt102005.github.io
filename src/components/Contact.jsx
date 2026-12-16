import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, Send, ArrowUp } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import { WaveDivider } from './WaveEffects';

export default function Contact({ onNavigate }) {
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const copyValue = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer
      id="contact"
      className="relative bg-violet-50/60 pt-4 pb-12 dark:bg-[#0b0915]"
    >
      <WaveDivider flip className="mb-10" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid gap-10 lg:grid-cols-12"
        >
          {/* Left info */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-amber-300">
              06 // Get In Touch
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Let&apos;s build something reliable together.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Open to Software Engineering, Full Stack, Backend, QA Automation, and AppSec roles. Reach out directly via email, phone, or LinkedIn.
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-violet-500/20 bg-white p-3.5 dark:bg-[#100e1c]">
                <a
                  href={`mailto:${profileData.email}`}
                  className="flex items-center gap-3 text-sm font-medium text-slate-800 hover:text-violet-600 dark:text-slate-200 dark:hover:text-amber-300"
                >
                  <Mail className="h-4 w-4 text-violet-500" />
                  <span className="break-all">{profileData.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('email', profileData.email)}
                  aria-label="Copy email"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-violet-500/10 hover:text-violet-500"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-violet-500/20 bg-white p-3.5 dark:bg-[#100e1c]">
                <a
                  href={`tel:${profileData.phone}`}
                  className="flex items-center gap-3 text-sm font-medium text-slate-800 hover:text-violet-600 dark:text-slate-200 dark:hover:text-amber-300"
                >
                  <Phone className="h-4 w-4 text-amber-500" />
                  <span>{profileData.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('phone', profileData.phone)}
                  aria-label="Copy phone"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-violet-500/10 hover:text-violet-500"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-violet-500/20 bg-white p-3.5 text-sm text-slate-700 dark:bg-[#100e1c] dark:text-slate-300">
                <MapPin className="h-4 w-4 text-emerald-500" />
                <span>{profileData.location}</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-violet-500/20 bg-white p-6 shadow-sm sm:p-7 lg:col-span-7 dark:bg-[#100e1c]"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Recruiter / Engineer Name"
                  className="w-full rounded-xl border border-violet-500/20 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-violet-500 dark:bg-slate-900/70 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-violet-500/20 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-violet-500 dark:bg-slate-900/70 dark:text-white"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about the role, project, or opportunity..."
                className="w-full rounded-xl border border-violet-500/20 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-violet-500 dark:bg-slate-900/70 dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-amber-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:opacity-95 sm:w-auto"
            >
              <Send className="h-4 w-4" />
              Send Message
            </button>
          </form>
        </motion.div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-violet-500/15 pt-6 text-xs text-slate-500 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {profileData.name}. Built with React, Tailwind CSS &amp; Framer Motion.
          </p>
          <a
            href="#top"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('#top');
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/20 px-3 py-1.5 font-medium text-slate-600 transition hover:border-amber-400 hover:text-amber-500 dark:text-slate-300"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
