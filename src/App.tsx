import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { Loader } from './components/Loader/Loader';
import { CustomCursor } from './components/CustomCursor/CustomCursor';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { Footer } from './components/Footer/Footer';
import { PROJECTS, type ProjectItem } from './data/projects';

const Skills = lazy(() =>
  import('./components/Skills/Skills').then((m) => ({ default: m.Skills }))
);
const Projects = lazy(() =>
  import('./components/Projects/Projects').then((m) => ({ default: m.Projects }))
);
const Timeline = lazy(() =>
  import('./components/Timeline/Timeline').then((m) => ({ default: m.Timeline }))
);
const Achievements = lazy(() =>
  import('./components/Achievements/Achievements').then((m) => ({ default: m.Achievements }))
);
const GitHubActivity = lazy(() =>
  import('./components/GitHubActivity/GitHubActivity').then((m) => ({ default: m.GitHubActivity }))
);
const Contact = lazy(() =>
  import('./components/Contact/Contact').then((m) => ({ default: m.Contact }))
);
const ProjectModal = lazy(() =>
  import('./components/ProjectModal/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

function SectionFallback() {
  return <div className="min-h-[240px] border-t border-[#242D3A]/40 bg-[#090B10]" />;
}

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > window.innerHeight * 0.9);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelectProjectById = (id: string) => {
    const found = PROJECTS.find((p) => p.id === id);
    if (found) {
      setSelectedProject(found);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-noise relative min-h-screen bg-[#090B10] text-[#F3F5F8]">
        <Loader />
        <CustomCursor />
        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Suspense fallback={<SectionFallback />}>
            <Skills onSelectProject={handleSelectProjectById} />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Projects onOpenProject={setSelectedProject} />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Timeline />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Achievements />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <GitHubActivity />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Contact />
          </Suspense>
        </main>

        <Footer />

        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed right-6 bottom-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#242D3A] bg-[#10141D]/90 text-[#F3F5F8] shadow-lg backdrop-blur-md transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}

        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      </div>
    </MotionConfig>
  );
}

export default App;
