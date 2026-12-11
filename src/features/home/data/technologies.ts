import type { Technology } from "../types/technology.types";
import { RiHtml5Fill } from "react-icons/ri";
import { FaCss3Alt, FaJs, FaJava } from "react-icons/fa";
import { SiSpring } from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";

export const frontendTechnologies: Technology[] = [
  {
    id: "html",
    name: "HTML",
    description: "HTML5",
    icon: RiHtml5Fill,
  },
  {
    id: "css",
    name: "CSS",
    description: "CSS3",
    icon: FaCss3Alt,
  },
  {
    id: "js",
    name: "Javascript",
    description: "Javascript",
    icon: FaJs,
  },
];
export const backendTechnologies: Technology[] = [
  {
    id: "java",
    name: "Java",
    description: "Java",
    icon: FaJava,
  },
  {
    id: "springboot",
    name: "SpringBoot",
    description: "SpringBoot",
    icon: SiSpring,
  },
  {
    id: "postgres",
    name: "Postgres",
    description: "Postgres",
    icon: BiLogoPostgresql,
  },
];
