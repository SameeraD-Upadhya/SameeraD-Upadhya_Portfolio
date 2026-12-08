import { motion } from 'framer-motion';
import { TIMELINE } from '../../data/achievements';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Timeline() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="journey"
      className="relative border-t border-[#242D3A]/60 bg-[#10141D]/40 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
            <span className="h-[1px] w-6 bg-[#3B82F6]" />
            <span>04 // Journey</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F5F8] sm:text-4xl lg:text-5xl">
            Development Timeline
          </h2>
        </motion.div>

        <div className="relative pl-6 sm:pl-8">
          {/* Vertical connecting line */}
          <motion.div
            initial={reducedMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ originY: 0 }}
            className="absolute top-2 bottom-2 left-2 w-[2px] bg-gradient-to-b from-[#3B82F6] via-[#242D3A] to-[#EF505B] sm:left-3"
          />

          <div className="space-y-10">
            {TIMELINE.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={reducedMotion ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative rounded-2xl border border-[#242D3A] bg-[#10141D] p-6 transition-colors hover:border-[#3B82F6]/50 sm:p-8"
              >
                {/* Node dot */}
                <span
                  className={`absolute top-8 -left-[25px] h-3.5 w-3.5 rounded-full border-2 border-[#090B10] sm:-left-[29px] ${
                    idx === TIMELINE.length - 1 ? 'bg-[#EF505B]' : 'bg-[#3B82F6]'
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-sm font-bold text-[#3B82F6]">{item.year}</span>
                  <span className="font-mono text-xs text-[#64748B]">{item.subtitle}</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-[#F3F5F8] sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#A0A9B7]">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="rounded-md border border-[#242D3A] bg-[#151B26] px-2.5 py-1 font-mono text-[11px] text-[#F3F5F8]"
                    >
                      {hl}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
