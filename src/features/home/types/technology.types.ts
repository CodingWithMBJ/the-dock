import type { IconType } from "react-icons";

export interface Technology {
  id: string;
  name: string;
  description: string;
  icon: IconType;
  category: string;
  experience: string;
  status: "Project experience" | "Résumé skill" | "Currently studying" | "Familiarity";
}
