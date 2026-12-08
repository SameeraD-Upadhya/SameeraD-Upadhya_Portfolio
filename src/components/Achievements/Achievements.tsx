import { motion } from 'framer-motion';
import { Award, BadgeCheck, ExternalLink, Users } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../../data/achievements';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Achievements() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      className="relative border-t border-[#242D3A]/60 bg-[#090B10] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#EF505B]">
            <span className="h-[1px] w-6 bg-[#EF505B]" />
            <span>05 // Recognition &amp; Credentials</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F5F8] sm:text-4xl lg:text-5xl">
            Achievements &amp; Certifications
          </h2>
        </motion.div>

        {/* Priority Achievement */}
        <div className="mb-14">
          {ACHIEVEMENTS.map((ach) => (
            <motion.div
              key={ach.id}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-2xl border border-[#EF505B]/40 bg-[#10141D] p-6 sm:p-8"
            >
              <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(239,80,91,0.12)_0%,transparent_70%)]" />

              <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EF505B]/15 px-3 py-1 font-mono text-xs font-semibold text-[#EF505B]">
                      <Award className="h-3.5 w-3.5" />
                      {ach.placement}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#242D3A] bg-[#151B26] px-3 py-1 font-mono text-xs text-[#A0A9B7]">
                      <Users className="h-3.5 w-3.5 text-[#3B82F6]" />
                      {ach.type}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-[#F3F5F8] sm:text-3xl">
                    {ach.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#64748B]">
                    {ach.event} — {ach.projectTitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#A0A9B7]">{ach.description}</p>
                </div>

                <div className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
                  {ach.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#242D3A] bg-[#151B26] px-3 py-1.5 font-mono text-xs text-[#F3F5F8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications Grid */}
        <div>
          <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-[#A0A9B7]">
            Verified Certifications
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group flex flex-col justify-between rounded-xl border border-[#242D3A] bg-[#10141D] p-5 transition-colors hover:border-[#3B82F6]/60 hover:bg-[#151B26]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3B82F6]">
                      {cert.provider}
                    </span>
                    <BadgeCheck className="h-4 w-4 text-[#3B82F6]" />
                  </div>
                  <h4 className="mt-3 font-display text-base font-semibold leading-snug text-[#F3F5F8]">
                    {cert.name}
                  </h4>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#242D3A]/80 pt-3">
                  <span className="font-mono text-[10px] text-[#64748B]">{cert.verifiedNote}</span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${cert.name} credential`}
                      className="text-[#A0A9B7] transition-colors hover:text-[#3B82F6]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
