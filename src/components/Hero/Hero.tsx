import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../Icons/BrandIcons';
import { PROFILE } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-dvh items-center overflow-hidden pt-24 pb-16 lg:pt-28"
    >
      {/* Animated Background Grid & Ambient Radial Glows (no heavy CSS blur) */}
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute -top-32 -left-32 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.12)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(239,80,91,0.1)_0%,transparent_70%)]" />

      {/* Vertical Side Indicator */}
      <div className="pointer-events-none absolute top-1/2 left-6 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex">
        <span className="h-12 w-[1px] bg-gradient-to-b from-transparent to-[#242D3A]" />
        <span className="font-mono text-[10px] tracking-[0.28em] text-[#64748B] [writing-mode:vertical-rl]">
          MYSURU // INDIA
        </span>
        <span className="h-12 w-[1px] bg-gradient-to-b from-[#242D3A] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left: Editorial Typography */}
        <div className="lg:col-span-7">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#242D3A] bg-[#10141D]/90 px-3.5 py-1.5"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#EF505B]" />
            <span className="font-mono text-xs tracking-wider text-[#A0A9B7]">
              HELLO, I&apos;M
            </span>
          </motion.div>

          {/* Masked Name Reveal */}
          <h1 className="font-display text-5xl font-bold tracking-tight text-[#F3F5F8] sm:text-6xl md:text-7xl lg:text-[5.25rem] lg:leading-[0.98]">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={reducedMotion ? false : { y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                {PROFILE.firstName.toUpperCase()}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block text-[#A0A9B7]"
                initial={reducedMotion ? false : { y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {PROFILE.lastName.toUpperCase()}
                <span className="text-[#3B82F6]">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-6 max-w-2xl font-display text-xl font-medium text-[#F3F5F8] sm:text-2xl"
          >
            {PROFILE.heroHeadline}
          </motion.p>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35 }}
            className="mt-4 max-w-xl text-base leading-relaxed text-[#A0A9B7]"
          >
            {PROFILE.heroDescription}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.button
              type="button"
              whileHover={reducedMotion ? undefined : { scale: 1.03 }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-2.5 rounded-lg bg-[#3B82F6] px-6 py-3.5 font-mono text-xs font-semibold tracking-wider text-[#F3F5F8] transition-colors hover:bg-[#2563EB]"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={reducedMotion ? undefined : { scale: 1.03 }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2.5 rounded-lg border border-[#242D3A] bg-[#10141D] px-6 py-3.5 font-mono text-xs font-semibold tracking-wider text-[#F3F5F8] transition-colors hover:border-[#EF505B] hover:bg-[#151B26]"
            >
              <span>LET&apos;S CONNECT</span>
            </motion.button>
          </motion.div>

          {/* Secondary Links */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.55 }}
            className="mt-8 flex flex-wrap items-center gap-6 text-sm text-[#A0A9B7]"
          >
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-[#3B82F6]"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-[#3B82F6]"
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-[#EF505B]"
            >
              <Mail className="h-4 w-4" />
              <span>{PROFILE.contact.email}</span>
            </a>
          </motion.div>
        </div>

        {/* Right: Profile Portrait */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md"
        >
          {/* Ambient accents */}
          <div className="pointer-events-none absolute -top-4 -right-4 h-24 w-24 rounded-tr-2xl border-t-2 border-r-2 border-[#3B82F6]/60" />
          <div className="pointer-events-none absolute -bottom-4 -left-4 h-24 w-24 rounded-bl-2xl border-b-2 border-l-2 border-[#EF505B]/60" />

          <div className="group relative overflow-hidden rounded-2xl border border-[#242D3A] bg-[#10141D] shadow-2xl">
            <div className="aspect-[4/5] w-full overflow-hidden">
              {!imgError ? (
                <picture>
                  <source srcSet={PROFILE.profileImage.avifSrc} type="image/avif" />
                  <source
                    srcSet={PROFILE.profileImage.srcSet}
                    sizes="(max-width: 640px) 90vw, 420px"
                    type="image/webp"
                  />
                  <img
                    src={PROFILE.profileImage.src}
                    alt={PROFILE.profileImage.alt}
                    width={800}
                    height={1000}
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </picture>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#151B26] text-[#A0A9B7]">
                  <span className="font-display text-5xl font-bold tracking-widest text-[#F3F5F8]">
                    {PROFILE.profileImage.fallbackInitials}
                  </span>
                  <span className="mt-2 font-mono text-xs text-[#64748B]">
                    {PROFILE.fullName}
                  </span>
                </div>
              )}
            </div>

            {/* Subtle bottom overlay */}
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#242D3A]/80 bg-[#090B10]/85 px-4 py-3 backdrop-blur-md">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#3B82F6]">
                  B.E. CSE • CGPA {PROFILE.education.cgpa}
                </p>
                <p className="text-xs text-[#A0A9B7]">MIT Mysore</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#242D3A] bg-[#151B26] px-2.5 py-1 font-mono text-[10px] text-[#F3F5F8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                OPEN TO BUILD
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll-down indicator */}
      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        animate={reducedMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[#64748B] transition-colors hover:text-[#F3F5F8] sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <ArrowDown className="h-4 w-4" />
      </motion.button>
    </section>
  );
}
