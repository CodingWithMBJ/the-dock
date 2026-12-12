import type { Technology } from "../types/technology.types";

import { RiHtml5Fill } from "react-icons/ri";

import { FaCss3Alt, FaJs, FaJava, FaReact } from "react-icons/fa";

import { SiSpring, SiTypescript, SiVite, SiVitest } from "react-icons/si";

import { BiLogoPostgresql } from "react-icons/bi";

export const frontendTechnologies: Technology[] = [
  {
    id: "html",
    name: "HTML",
    description:
      "Building structured web interfaces using semantic HTML, meaningful document structure, forms and accessible interactive elements.",
    icon: RiHtml5Fill,
  },
  {
    id: "css",
    name: "CSS",
    description:
      "Creating responsive layouts using Flexbox, Grid, custom properties, fluid typography, container queries, transitions and CSS animations.",
    icon: FaCss3Alt,
  },
  {
    id: "js",
    name: "JavaScript",
    description:
      "Developing interactive application behavior through event handling, array methods, asynchronous programming, browser APIs and DOM manipulation.",
    icon: FaJs,
  },
  {
    id: "typescript",
    name: "TypeScript",
    description:
      "Using static typing, interfaces, union types and typed component props to improve application reliability and maintainability.",
    icon: SiTypescript,
  },
  {
    id: "react",
    name: "React",
    description:
      "Building component-based interfaces using props, state, hooks, reducers, conditional rendering and reusable component architecture.",
    icon: FaReact,
  },
  {
    id: "vite",
    name: "Vite",
    description:
      "Using modern frontend development tooling for local development, module management and optimized production builds.",
    icon: SiVite,
  },
  {
    id: "vitest",
    name: "Vitest",
    description:
      "Writing automated tests for application logic, state transitions, reducer behavior and edge cases.",
    icon: SiVitest,
  },
];

export const backendTechnologies: Technology[] = [
  {
    id: "java",
    name: "Java",
    description:
      "Developing a foundation in object-oriented programming, classes, methods, collections, data structures and problem solving.",
    icon: FaJava,
  },
  {
    id: "springboot",
    name: "Spring Boot",
    description:
      "Currently studying backend application development, REST controllers, HTTP endpoints and service-oriented application structure.",
    icon: SiSpring,
  },
  {
    id: "postgres",
    name: "PostgreSQL",
    description:
      "Developing relational database skills through SQL queries, table relationships, data modeling and database design fundamentals.",
    icon: BiLogoPostgresql,
  },
];
