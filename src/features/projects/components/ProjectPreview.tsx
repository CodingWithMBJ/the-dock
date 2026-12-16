import {
  Monitor,
  ShoppingCart,
  ScanLine,
  FolderCode,
  ExternalLink,
} from "lucide-react";

import ProjectGallery from "./ProjectGallery";

import { SiGithub } from "react-icons/si";

import { projectStatusLabels } from "../data/projects";

import type { Project } from "../types/project.types";

interface ProjectPreviewProps {
  project: Project;
}

const previewIcons = {
  "the-dock": Monitor,
  "my-cart-share": ShoppingCart,
  "receipt-scanner": ScanLine,
};

const ProjectPreview = ({ project }: ProjectPreviewProps) => {
  const Icon =
    previewIcons[project.id as keyof typeof previewIcons] ?? FolderCode;

  return (
    <div className="project-preview">
      <ProjectGallery
        key={project.id}
        projectName={project.name}
        screenshots={project.screenshots ?? (project.image ? [{ src: project.image, alt: `${project.name} application preview` }] : [])}
        fallback={<div className="project-preview-placeholder"><Icon size={64} aria-hidden="true" /><span>{project.name}</span><p>Project preview</p></div>}
      />

      <header className="project-preview-header">
        <div>
          <p className="project-eyebrow">{project.category}</p>

          <h2>{project.name}</h2>
        </div>

        <span className="project-status" data-status={project.status}>
          {projectStatusLabels[project.status]}
        </span>
      </header>

      <p className="project-description">{project.description}</p>

      <section className="project-technologies">
        <h3>
          {project.status === "planned"
            ? "Proposed Technologies"
            : "Technologies"}
        </h3>

        <ul>
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </section>

      {(project.repositoryUrl || project.liveUrl) && (
        <nav className="project-links" aria-label={`${project.name} links`}>
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiGithub size={18} aria-hidden="true" />
              Source Code
            </a>
          )}

          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={18} aria-hidden="true" />
              Live Demo
            </a>
          )}
        </nav>
      )}
    </div>
  );
};

export default ProjectPreview;
