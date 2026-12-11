import type { Technology } from "../types/technology.types";
import "../styles/TechnologyCard.css";

interface TechnologyCardProps {
  technology: Technology;
}

const TechnologyCard = ({ technology }: TechnologyCardProps) => {
  return (
    <button type="button" className="technology-card">
      {<technology.icon size={24} />}
      <span>{technology.name}</span>
    </button>
  );
};

export default TechnologyCard;
