import { useState } from "react";
import type { Technology } from "../types/technology.types";
import TechnologyCard from "./TechnologyCard";
import "../styles/TechnologyGroups.css";

interface TechnologyGroupsProps {
  technologies: Technology[];
  selectedTechnology: Technology | null;
  onTechnologySelect: (technology: Technology) => void;
  disabled: boolean;
  compact?: boolean;
}

export default function TechnologyGroups({ technologies, selectedTechnology, onTechnologySelect, disabled, compact = false }: TechnologyGroupsProps) {
  const categories = [...new Set(technologies.map((technology) => technology.category))];
  const [category, setCategory] = useState(categories[0]);
  const activeCategory = categories.includes(category) ? category : categories[0];
  const selected = selectedTechnology?.category === activeCategory ? selectedTechnology : null;

  return (
    <div className="technology-groups">
      <div className="technology-categories" role="group" aria-label="Technology categories">
        {categories.map((name) => (
          <button key={name} type="button" disabled={disabled} aria-pressed={activeCategory === name} onClick={() => setCategory(name)}>{name}</button>
        ))}
      </div>
      <div className={compact ? "stack-modal-grid" : "technology-grid"}>
        {technologies.filter((technology) => technology.category === activeCategory).map((technology) => (
          <TechnologyCard key={technology.id} technology={technology} onTechnologySelect={onTechnologySelect} isSelected={selected?.id === technology.id} disabled={disabled} />
        ))}
      </div>
      <div className={compact ? "stack-modal-details" : "technology-details"} aria-live="polite">
        {selected ? <>
          <h3>{selected.name}</h3>
          <p className="technology-status">{selected.status}</p>
          <p>{selected.description}</p>
          <p><strong>Relevant experience:</strong> {selected.experience}</p>
        </> : <p>Select a skill to view its details.</p>}
      </div>
    </div>
  );
}
