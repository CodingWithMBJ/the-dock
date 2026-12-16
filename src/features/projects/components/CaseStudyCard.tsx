import { useId } from "react";

import {
  Target,
  Layers,
  Code2,
  Puzzle,
  FlaskConical,
  Lightbulb,
  RotateCw,
  ArrowLeft,
} from "lucide-react";

import ProjectPreview from "./ProjectPreview";

import type { Project } from "../types/project.types";

interface CaseStudyCardProps {
  project: Project;
  isFlipped: boolean;
  onFlip: () => void;
  compact?: boolean;
}

const CaseStudyCard = ({ project, isFlipped, onFlip, compact = false }: CaseStudyCardProps) => {
  const cardId = useId();

  const caseStudySections = [
    {
      title: "Objective",
      icon: Target,
      content: project.caseStudy.objective,
    },
    {
      title: "Architecture",
      icon: Layers,
      content: project.caseStudy.architecture,
    },
    {
      title: "Implementation",
      icon: Code2,
      content: project.caseStudy.implementation,
    },
    {
      title: "Challenges",
      icon: Puzzle,
      content: project.caseStudy.challenges,
    },
    {
      title: "Testing",
      icon: FlaskConical,
      content: project.caseStudy.testing,
    },
    {
      title: "Lessons & Learning",
      icon: Lightbulb,
      content: project.caseStudy.lessons,
    },
  ];

  return (
    <div className="case-study-workspace" data-compact={compact}>
      <div className="case-study-scene">
        <div id={cardId} className="case-study-card" data-flipped={isFlipped}>
          <div
            className="case-study-face case-study-front"
            aria-hidden={isFlipped}
            inert={isFlipped}
          >
            <ProjectPreview project={project} />
          </div>

          <div
            className="case-study-face case-study-back"
            aria-hidden={!isFlipped}
            inert={!isFlipped}
          >
            <header className="case-study-header">
              <p className="project-eyebrow">Engineering Case Study</p>

              <h2>{project.name}</h2>
            </header>

            <div className="case-study-sections">
              {caseStudySections.map((section) => (
                <section key={section.title} className="case-study-section">
                  <div className="case-study-section-title">
                    <section.icon size={20} aria-hidden="true" />

                    <h3>{section.title}</h3>
                  </div>

                  <p>{section.content}</p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="case-study-toggle"
        aria-controls={cardId}
        aria-pressed={isFlipped}
        aria-label="Toggle case study view"
        onClick={onFlip}
      >
        {isFlipped ? (
          <ArrowLeft size={20} aria-hidden="true" />
        ) : (
          <RotateCw size={20} aria-hidden="true" />
        )}

        {isFlipped ? "Back to Preview" : "Explore Case Study"}
      </button>
    </div>
  );
};

export default CaseStudyCard;
