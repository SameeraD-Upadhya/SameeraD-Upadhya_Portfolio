import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS, type SkillCategory, type SkillItem } from '../../data/skills';
import { PROJECTS } from '../../data/projects';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SkillsProps {
  onSelectProject?: (projectId: string) => void;
}

export function Skills({ onSelectProject }: SkillsProps) {
  const reducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategory>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILLS[0]);

  const filteredSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  const associatedProjects = PROJECTS.filter((p) => selectedSkill.projects.includes(p.id));

  return (
    <section
      id="skills"
      className="relative border-t border-[#242D3A]/60 bg-[#10141D]/40 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
              <span className="h-[1px] w-6 bg-[#3B82F6]" />
              <span>02 // Technology Stack</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F5F8] sm:text-4xl lg:text-5xl">
              Tools &amp; Technologies
            </h2>
          </div>

          {/* Category Switcher */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
            {(['All', ...SKILL_CATEGORIES] as const).map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg px-3.5 py-2 font-mono text-xs transition-all ${
                    isActive
                      ? 'bg-[#3B82F6] text-[#F3F5F8]'
                      : 'border border-[#242D3A] bg-[#10141D] text-[#A0A9B7] hover:border-[#3B82F6]/50 hover:text-[#F3F5F8]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Skill Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-8">
            {filteredSkills.map((skill, idx) => {
              const isSelected = selectedSkill.id === skill.id;
              return (
                <motion.button
                  key={skill.id}
                  type="button"
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                  onClick={() => setSelectedSkill(skill)}
                  className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                    isSelected
                      ? 'border-[#3B82F6] bg-[#151B26]'
                      : 'border-[#242D3A] bg-[#10141D] hover:border-[#3B82F6]/50 hover:bg-[#151B26]/70'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      {skill.category}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isSelected ? 'bg-[#3B82F6]' : 'bg-[#242D3A] group-hover:bg-[#3B82F6]/60'
                      }`}
                    />
                  </div>
                  <div className="mt-4">
                    <p className="font-display text-base font-semibold text-[#F3F5F8]">
                      {skill.name}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#A0A9B7]">
                      {skill.projects.length > 0
                        ? `${skill.projects.length} verified ${
                            skill.projects.length === 1 ? 'project' : 'projects'
                          }`
                        : 'Core foundation'}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Selected Skill Detail & Project Association Panel */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-xl border border-[#242D3A] bg-[#10141D] p-6">
              <div className="flex items-center justify-between border-b border-[#242D3A] pb-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#3B82F6]">
                    Selected Technology
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#F3F5F8]">
                    {selectedSkill.name}
                  </h3>
                </div>
                <span className="rounded-md border border-[#242D3A] bg-[#151B26] px-2.5 py-1 font-mono text-[10px] text-[#A0A9B7]">
                  {selectedSkill.category}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#A0A9B7]">{selectedSkill.note}</p>

              <div className="mt-6">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                  Verified Project Usage
                </p>
                {associatedProjects.length > 0 ? (
                  <div className="space-y-2.5">
                    {associatedProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => onSelectProject?.(project.id)}
                        className="group flex w-full items-center justify-between rounded-lg border border-[#242D3A] bg-[#151B26] px-3.5 py-2.5 text-left transition-colors hover:border-[#3B82F6]"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#F3F5F8]">{project.title}</p>
                          <p className="font-mono text-[10px] text-[#64748B]">{project.category}</p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-[#A0A9B7] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3B82F6]" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="rounded-lg border border-dashed border-[#242D3A] bg-[#090B10]/50 p-3.5 text-xs text-[#64748B]">
                    Used in academic coursework, algorithmic problem-solving, and foundational
                    systems.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
