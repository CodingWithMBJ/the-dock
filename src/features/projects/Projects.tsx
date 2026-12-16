import { useState } from "react";

import ProjectSelector from "./components/ProjectSelector";
import CaseStudyCard from "./components/CaseStudyCard";

import useMediaQuery from "../../shared/hooks/useMediaQuery";
import ProjectModal from "./components/ProjectModal";

import { projects } from "./data/projects";

import "./styles/Projects.css";

const Projects = () => {
  const [selectedProjectId, setSelectedProjectId] = useState(
    projects[0]?.id ?? "",
  );

  const compact = useMediaQuery("(max-width: 1024px), (pointer: coarse)");
  const [modalOpen, setModalOpen] = useState(false);

  const [isFlipped, setIsFlipped] = useState(false);

  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId,
  );

  const handleProjectSelect = (projectId: string) => {
    setSelectedProjectId(projectId);
    setIsFlipped(false);
    if (compact) setModalOpen(true);
  };

  const handleCardFlip = () => {
    setIsFlipped((previousValue) => !previousValue);
  };

  if (!selectedProject) {
    return (
      <section className="projects-empty">
        <h1>Projects</h1>
        <p>No projects are currently available.</p>
      </section>
    );
  }

  return (
    <section
      className="projects-workspace"
      aria-label="Software engineering projects"
    >
      <ProjectSelector
        projects={projects}
        selectedProjectId={compact ? "" : selectedProjectId}
        onProjectSelect={handleProjectSelect}
      />

      {!compact && <CaseStudyCard
        key={selectedProjectId}
        project={selectedProject}
        isFlipped={isFlipped}
        onFlip={handleCardFlip}
      />}
      {compact && modalOpen && <ProjectModal projects={projects} project={selectedProject} onSelect={handleProjectSelect} onClose={() => setModalOpen(false)} />}
    </section>
  );
};

export default Projects;
