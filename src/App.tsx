import { useState } from 'react';
import { Loader } from './components/Loader/Loader';
import { CustomCursor } from './components/CustomCursor/CustomCursor';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { Skills } from './components/Skills/Skills';
import { Projects } from './components/Projects/Projects';
import { ProjectModal } from './components/ProjectModal/ProjectModal';
import { Timeline } from './components/Timeline/Timeline';
import { Achievements } from './components/Achievements/Achievements';
import { GitHubActivity } from './components/GitHubActivity/GitHubActivity';
import { LinkedInActivity } from './components/LinkedInActivity/LinkedInActivity';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { PROJECTS, type ProjectItem } from './data/projects';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleSelectProjectById = (id: string) => {
    const found = PROJECTS.find((p) => p.id === id);
    if (found) {
      setSelectedProject(found);
    }
  };

  return (
    <div className="bg-noise relative min-h-screen bg-[#090B10] text-[#F3F5F8]">
      <Loader />
      <CustomCursor />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills onSelectProject={handleSelectProjectById} />
        <Projects onOpenProject={setSelectedProject} />
        <Timeline />
        <Achievements />
        <GitHubActivity />
        <LinkedInActivity />
        <Contact />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
