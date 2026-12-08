import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Users } from 'lucide-react';
import { GithubIcon } from '../Icons/BrandIcons';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../../data/projects';
import { ProjectVisual } from './ProjectVisual';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ProjectsProps {
  onOpenProject: (project: ProjectItem) => void;
}

export function Projects({ onOpenProject }: ProjectsProps) {
  const reducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="relative border-t border-[#242D3A]/60 bg-[#090B10] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header & Filters */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
              <span className="h-[1px] w-6 bg-[#3B82F6]" />
              <span>03 // Curated Work</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F5F8] sm:text-4xl lg:text-5xl">
              Selected Projects
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`rounded-lg px-3.5 py-2 font-mono text-xs transition-all ${
                    isActive
                      ? 'bg-[#3B82F6] text-[#F3F5F8]'
                      : 'border border-[#242D3A] bg-[#10141D] text-[#A0A9B7] hover:border-[#3B82F6]/50 hover:text-[#F3F5F8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const isFeaturedWide = idx === 0 && activeFilter === 'All';
            return (
              <motion.article
                key={project.id}
                data-cursor="project"
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                onClick={() => onOpenProject(project)}
                className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[#242D3A] bg-[#10141D] transition-all duration-300 hover:-translate-y-1 hover:border-[#3B82F6]/70 hover:bg-[#151B26]/90 ${
                  isFeaturedWide ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                }`}
              >
                {/* Visual Preview */}
                <div
                  className={`border-b border-[#242D3A] ${
                    isFeaturedWide ? 'md:col-span-5 md:border-r md:border-b-0' : 'h-52'
                  }`}
                >
                  <ProjectVisual theme={project.visualTheme} />
                </div>

                {/* Card Content */}
                <div
                  className={`flex flex-1 flex-col justify-between p-6 ${
                    isFeaturedWide ? 'md:col-span-7 md:p-8' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#3B82F6]">
                        {project.category}
                      </span>
                      {project.collaboration !== 'Individual' ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EF505B]/40 bg-[#EF505B]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#EF505B]">
                          <Users className="h-3 w-3" />
                          {project.collaboration}
                        </span>
                      ) : (
                        <span className="font-mono text-[10px] text-[#64748B]">
                          {project.status}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 flex items-center gap-2 font-display text-2xl font-bold text-[#F3F5F8] transition-colors group-hover:text-[#3B82F6]">
                      <span>{project.title}</span>
                      <ArrowUpRight className="h-5 w-5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#A0A9B7]">{project.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#A0A9B7]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#242D3A]/80 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#242D3A] bg-[#090B10] px-2 py-0.5 font-mono text-[10px] text-[#A0A9B7]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="rounded-md border border-[#242D3A] bg-[#090B10] px-2 py-0.5 font-mono text-[10px] text-[#64748B]">
                          +{project.techStack.length - 4}
                        </span>
                      )}
                    </div>

                    <div
                      className="flex items-center gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub Repository`}
                          className="text-[#A0A9B7] transition-colors hover:text-[#F3F5F8]"
                        >
                          <GithubIcon className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} Live Demo`}
                          className="text-[#3B82F6] transition-colors hover:text-[#60A5FA]"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
