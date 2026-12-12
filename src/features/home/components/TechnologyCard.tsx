import type { Technology } from "../types/technology.types";

import "../styles/TechnologyCard.css";

interface TechnologyCardProps {
  technology: Technology;
  onTechnologySelect: (technology: Technology) => void;
  isSelected: boolean;
  disabled: boolean;
}

const TechnologyCard = ({
  technology,
  onTechnologySelect,
  isSelected,
  disabled,
}: TechnologyCardProps) => {
  return (
    <button
      type="button"
      className="technology-card"
      aria-pressed={isSelected}
      disabled={disabled}
      onClick={() => onTechnologySelect(technology)}
    >
      <technology.icon size={24} aria-hidden="true" />

      <span>{technology.name}</span>
    </button>
  );
};

export default TechnologyCard;
