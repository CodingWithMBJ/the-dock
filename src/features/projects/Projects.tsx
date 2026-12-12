import { useState } from "react";

import ProjectSelector from "./components/ProjectSelector";
import CaseStudyCard from "./components/CaseStudyCard";

import { projects } from "./data/projects";

import "./styles/Projects.css";

const Projects = () => {
  const [selectedProjectId, setSelectedProjectId] = useState(
    projects[0]?.id ?? "",
  );

  const [isFlipped, setIsFlipped] = useState(false);

  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId,
  );

  const handleProjectSelect = (projectId: string) => {
    setSelectedProjectId(projectId);
    setIsFlipped(false);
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
        selectedProjectId={selectedProjectId}
        onProjectSelect={handleProjectSelect}
      />

      <CaseStudyCard
        key={selectedProjectId}
        project={selectedProject}
        isFlipped={isFlipped}
        onFlip={handleCardFlip}
      />
    </section>
  );
};

export default Projects;
