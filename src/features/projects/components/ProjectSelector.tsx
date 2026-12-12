import {
  Monitor,
  ShoppingCart,
  ScanLine,
  ChevronRight,
  FolderCode,
} from "lucide-react";

import { projectStatusLabels } from "../data/projects";

import type { Project } from "../types/project.types";

interface ProjectSelectorProps {
  projects: Project[];
  selectedProjectId: string;
  onProjectSelect: (projectId: string) => void;
}

const projectIcons = {
  "the-dock": Monitor,
  "my-cart-share": ShoppingCart,
  "receipt-scanner": ScanLine,
};

const ProjectSelector = ({
  projects,
  selectedProjectId,
  onProjectSelect,
}: ProjectSelectorProps) => {
  return (
    <aside className="project-selector">
      <header className="project-selector-header">
        <p className="project-eyebrow">CodingWithMBJ</p>

        <h1>Selected Projects</h1>

        <p>
          Explore my applications, technical decisions and engineering journey.
        </p>
      </header>

      <div className="project-list" role="group" aria-label="Select a project">
        {projects.map((project) => {
          const Icon =
            projectIcons[project.id as keyof typeof projectIcons] ?? FolderCode;

          return (
            <button
              key={project.id}
              type="button"
              className="project-option"
              aria-pressed={selectedProjectId === project.id}
              onClick={() => onProjectSelect(project.id)}
            >
              <div className="project-option-icon">
                <Icon size={22} aria-hidden="true" />
              </div>

              <div className="project-option-content">
                <span className="project-option-name">{project.name}</span>

                <span className="project-option-category">
                  {project.category}
                </span>

                <span className="project-status" data-status={project.status}>
                  {projectStatusLabels[project.status]}
                </span>
              </div>

              <ChevronRight
                className="project-option-arrow"
                size={18}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
};

export default ProjectSelector;
