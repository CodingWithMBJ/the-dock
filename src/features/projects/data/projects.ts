import type { Project, ProjectStatus } from "../types/project.types";

export const projectStatusLabels: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-development": "In Development",
  planned: "Planned",
};

export const projects: Project[] = [
  {
    id: "the-dock",
    name: "The Dock",
    category: "Interactive Portfolio",
    status: "in-development",

    description:
      "An interactive software engineering portfolio featuring animated navigation, responsive technology exploration and an adaptive content workspace.",

    technologies: [
      "React",
      "TypeScript",
      "CSS",
      "Vite",
      "React Router",
      "Vitest",
    ],

    caseStudy: {
      objective:
        "Build a distinctive portfolio that demonstrates frontend engineering, interactive design and maintainable application architecture.",

      architecture:
        "A feature-based React application with typed components, shared hooks, persistent application shell and reducer-driven animation lifecycles.",

      implementation:
        "Implemented draggable desktop navigation, theme switching, animated section transitions, technology exploration and responsive mobile dialogs.",

      challenges:
        "Coordinating independent animations, handling interrupted transitions, maintaining responsive layouts and preventing inconsistent application state.",

      testing:
        "Reducer unit tests and manual browser verification covering navigation, state transitions, responsive behavior and reduced motion.",

      lessons:
        "Separating application state from presentation and isolating animation responsibilities makes complex interfaces easier to maintain and debug.",
    },
  },

  {
    id: "my-cart-share",
    name: "My Cart Share",
    category: "Browser Extension",
    status: "in-development",

    description:
      "A Chrome extension designed to capture shopping cart information and eventually allow users to save and share their carts.",

    technologies: ["JavaScript", "HTML", "CSS", "Chrome Extensions API"],

    caseStudy: {
      objective:
        "Create a convenient way for users to preserve shopping cart information and share it with others.",

      architecture:
        "A Chrome Manifest V3 extension using popup scripts, content scripts, browser messaging and local storage.",

      implementation:
        "Initial development includes popup interactions, cart extraction requests, communication with content scripts and local storage integration.",

      challenges:
        "Extracting structured product information and supporting differences between shopping websites.",

      testing:
        "Comprehensive extension testing and cross-store compatibility verification remain planned.",

      lessons:
        "The project provides practical experience with browser APIs, asynchronous JavaScript and communication between independent application contexts.",
    },
  },

  {
    id: "receipt-scanner",
    name: "Receipt Scanner",
    category: "Mobile Application",
    status: "planned",

    description:
      "A planned mobile shopping application for capturing product information, calculating shopping totals and generating shareable receipts.",

    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Java",
      "Spring Boot",
      "PostgreSQL",
    ],

    caseStudy: {
      objective:
        "Help shoppers capture product information, monitor shopping totals and generate organized digital receipts.",

      architecture:
        "A proposed mobile application with local data management and an eventual Spring Boot API backed by PostgreSQL.",

      implementation:
        "Planned development includes cart management, camera integration, product scanning, receipt generation and optional account synchronization.",

      challenges:
        "Accurate product data extraction, price validation, camera permissions and reliable receipt generation.",

      testing:
        "Planned testing includes cart calculations, input validation, mobile interactions and backend integration.",

      lessons:
        "The project is intended to develop practical experience in mobile engineering, data modeling and full-stack application development.",
    },
  },
];
