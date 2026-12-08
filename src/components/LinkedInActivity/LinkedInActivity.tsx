import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LinkedinIcon } from '../Icons/BrandIcons';
import { LINKEDIN_HIGHLIGHTS } from '../../data/achievements';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function LinkedInActivity() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative border-t border-[#242D3A]/60 bg-[#090B10] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
              <span className="h-[1px] w-6 bg-[#3B82F6]" />
              <span>07 // Updates</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F5F8] sm:text-4xl">
              LinkedIn Highlights
            </h2>
          </div>

          <a
            href="https://www.linkedin.com/in/sameera-d-upadhya-806886343/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#A0A9B7] transition-colors hover:text-[#3B82F6]"
          >
            <LinkedinIcon className="h-4 w-4" />
            <span>View Full Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {LINKEDIN_HIGHLIGHTS.map((item, idx) => (
            <motion.a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group flex flex-col justify-between rounded-xl border border-[#242D3A] bg-[#10141D] p-6 transition-colors hover:border-[#3B82F6]/60 hover:bg-[#151B26]"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                  <span className="text-[#3B82F6]">{item.category}</span>
                  <span>{item.date}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#F3F5F8] group-hover:text-[#3B82F6]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A0A9B7]">{item.summary}</p>
              </div>

              <div className="mt-5 flex items-center gap-1.5 font-mono text-xs text-[#A0A9B7] group-hover:text-[#F3F5F8]">
                <span>Read on LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
