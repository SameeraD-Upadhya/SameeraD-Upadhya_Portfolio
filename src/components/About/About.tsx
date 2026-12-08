import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Layers, MapPin, GraduationCap } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const ENJOY_ICONS = [Layers, Cpu, Database, Code2];

export function About() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative border-t border-[#242D3A]/60 bg-[#090B10] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col gap-3"
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
            <span className="h-[1px] w-6 bg-[#3B82F6]" />
            <span>01 // About Me</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F3F5F8] sm:text-4xl lg:text-5xl">
            Engineering with purpose &amp; curiosity.
          </h2>
        </motion.div>

        {/* Asymmetrical Two-Column Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Narrative & Identity Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between gap-8 lg:col-span-6"
          >
            <div className="space-y-5 text-base leading-relaxed text-[#A0A9B7] sm:text-lg">
              {PROFILE.aboutSummary.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Identity Card */}
            <div className="rounded-xl border border-[#242D3A] bg-[#10141D] p-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#242D3A] bg-[#151B26] text-[#3B82F6]">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                      Education
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#F3F5F8]">
                      {PROFILE.education.degree}
                    </p>
                    <p className="text-xs text-[#A0A9B7]">{PROFILE.education.institution}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#242D3A] bg-[#151B26] text-[#EF505B]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#F3F5F8]">{PROFILE.location}</p>
                    <p className="text-xs text-[#A0A9B7]">{PROFILE.education.period}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: What I Enjoy Building */}
          <div className="lg:col-span-6">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#A0A9B7]">
              What I Enjoy Building
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PROFILE.enjoyBuilding.map((item, idx) => {
                const Icon = ENJOY_ICONS[idx % ENJOY_ICONS.length];
                return (
                  <motion.div
                    key={item.title}
                    initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="group rounded-xl border border-[#242D3A] bg-[#10141D] p-5 transition-colors hover:border-[#3B82F6]/60 hover:bg-[#151B26]"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-[#242D3A] bg-[#090B10] text-[#3B82F6] transition-colors group-hover:border-[#3B82F6]/50">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#F3F5F8]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A0A9B7]">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
