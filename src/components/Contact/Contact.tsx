import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../Icons/BrandIcons';
import { PROFILE } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Contact() {
  const reducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [launchedMailto, setLaunchedMailto] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLaunchedMailto(false);

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Please fill in all fields before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoUrl = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    setLaunchedMailto(true);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#242D3A]/60 bg-[#10141D]/40 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Heading & Direct Links */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#EF505B]">
              <span className="h-[1px] w-6 bg-[#EF505B]" />
              <span>08 // Contact</span>
            </div>

            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F3F5F8] sm:text-5xl">
              Have an idea worth building?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A0A9B7]">
              Let&apos;s connect, exchange ideas, and explore meaningful opportunities to build
              technology.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="group flex items-center justify-between rounded-xl border border-[#242D3A] bg-[#10141D] p-4 transition-colors hover:border-[#3B82F6]"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-[#3B82F6]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      Email
                    </p>
                    <p className="text-sm font-medium text-[#F3F5F8]">{PROFILE.contact.email}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3B82F6]" />
              </a>

              <div className="grid grid-cols-2 gap-4">
                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-[#242D3A] bg-[#10141D] p-4 transition-colors hover:border-[#3B82F6]"
                >
                  <div className="flex items-center gap-2.5">
                    <GithubIcon className="h-4 w-4 text-[#A0A9B7] group-hover:text-[#F3F5F8]" />
                    <span className="text-sm font-medium text-[#F3F5F8]">GitHub</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#64748B] group-hover:text-[#3B82F6]" />
                </a>

                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-[#242D3A] bg-[#10141D] p-4 transition-colors hover:border-[#3B82F6]"
                >
                  <div className="flex items-center gap-2.5">
                    <LinkedinIcon className="h-4 w-4 text-[#A0A9B7] group-hover:text-[#F3F5F8]" />
                    <span className="text-sm font-medium text-[#F3F5F8]">LinkedIn</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#64748B] group-hover:text-[#3B82F6]" />
                </a>
              </div>

              <div className="flex items-center gap-2.5 pt-2 font-mono text-xs text-[#64748B]">
                <MapPin className="h-4 w-4 text-[#EF505B]" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Contact Form (Mailto Fallback) */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#242D3A] bg-[#10141D] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#A0A9B7]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required
                    className="w-full rounded-lg border border-[#242D3A] bg-[#090B10] px-4 py-3 text-sm text-[#F3F5F8] placeholder-[#64748B] outline-none transition-colors focus:border-[#3B82F6]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#A0A9B7]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-lg border border-[#242D3A] bg-[#090B10] px-4 py-3 text-sm text-[#F3F5F8] placeholder-[#64748B] outline-none transition-colors focus:border-[#3B82F6]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#A0A9B7]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project collaboration, internship, or inquiry"
                  required
                  className="w-full rounded-lg border border-[#242D3A] bg-[#090B10] px-4 py-3 text-sm text-[#F3F5F8] placeholder-[#64748B] outline-none transition-colors focus:border-[#3B82F6]"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#A0A9B7]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about what you're building..."
                  required
                  className="w-full resize-none rounded-lg border border-[#242D3A] bg-[#090B10] px-4 py-3 text-sm text-[#F3F5F8] placeholder-[#64748B] outline-none transition-colors focus:border-[#3B82F6]"
                />
              </div>

              {error && (
                <p className="mt-4 font-mono text-xs text-[#EF505B]" role="alert">
                  {error}
                </p>
              )}

              {launchedMailto && (
                <p className="mt-4 font-mono text-xs text-[#3B82F6]" role="status">
                  Opening your default email client with your message pre-filled.
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#3B82F6] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#F3F5F8] transition-colors hover:bg-[#2563EB]"
                >
                  <Send className="h-4 w-4" />
                  <span>Send via Email Client</span>
                </button>
                <span className="font-mono text-[11px] text-[#64748B]">
                  Direct mailto: {PROFILE.contact.email}
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
