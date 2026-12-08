import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Users, X, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from '../Icons/BrandIcons';
import type { ProjectItem } from '../../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#090B10]/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#242D3A] bg-[#10141D] p-6 shadow-2xl sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-lg border border-[#242D3A] bg-[#151B26] text-[#A0A9B7] transition-colors hover:border-[#EF505B] hover:text-[#F3F5F8]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="pr-10">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs uppercase tracking-wider text-[#3B82F6]">
                  {project.category}
                </span>
                <span className="text-[#242D3A]">•</span>
                <span className="font-mono text-xs text-[#A0A9B7]">{project.status}</span>
                {project.collaboration !== 'Individual' && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EF505B]/40 bg-[#EF505B]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#EF505B]">
                    <Users className="h-3 w-3" />
                    {project.collaboration}
                  </span>
                )}
              </div>

              <h3
                id="modal-project-title"
                className="mt-3 font-display text-2xl font-bold text-[#F3F5F8] sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-base text-[#A0A9B7]">{project.subtitle}</p>
            </div>

            {/* Overview */}
            <div className="mt-6 space-y-6 border-t border-[#242D3A] pt-6">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#64748B]">
                  Problem Addressed
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#A0A9B7]">{project.problem}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#64748B]">
                  Technical Implementation
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#A0A9B7]">
                  {project.implementation}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#64748B]">
                  Core Features
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#F3F5F8]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                      <span className="text-[#A0A9B7]">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#64748B]">
                  Technology Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#242D3A] bg-[#151B26] px-3 py-1 font-mono text-xs text-[#F3F5F8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Links */}
            {(project.githubUrl || project.liveUrl) && (
              <div className="mt-8 flex flex-wrap gap-3 border-t border-[#242D3A] pt-6">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#242D3A] bg-[#151B26] px-4 py-2.5 font-mono text-xs font-medium text-[#F3F5F8] transition-colors hover:border-[#3B82F6]"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>View Repository</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 font-mono text-xs font-medium text-[#F3F5F8] transition-colors hover:bg-[#2563EB]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Open Live Demo</span>
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
