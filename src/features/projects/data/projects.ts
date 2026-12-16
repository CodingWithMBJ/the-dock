import type { Project, ProjectStatus } from "../types/project.types";

export const projectStatusLabels: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-development": "In Development",
  planned: "Planned",
};

export const projects: Project[] = [
  {
    id: "finsight",
    name: "FinSight",
    category: "Collaborative Engineering",
    status: "completed",

    description:
      "An AI-powered investment intelligence platform developed during an eight-week Coding Temple Tech Residency, where I contributed as a frontend software engineer within a five-member cross-functional engineering team.",

    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Recharts",
      "React Router",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "OpenAI API",
      "Vitest",
      "Vite",
    ],

    screenshots: [],

    caseStudy: {
      objective:
        "Develop an investment intelligence platform that brings portfolio management, financial data visualization and AI-assisted insights together within a unified user experience.",

      architecture:
        "A full-stack application combining a feature-based React and TypeScript frontend with REST API integration, a Python FastAPI backend and PostgreSQL persistence.",

      implementation:
        "My frontend contributions included application architecture, landing page development, dashboard interfaces, portfolio management features, and the integration of AI chat and financial insights.",

      challenges:
        "Coordinating frontend and backend development within a cross-functional team, integrating financial and AI-driven data, and maintaining consistent interfaces across interconnected application features.",

      testing:
        "The project includes frontend automated tests using Vitest and React Testing Library. Final test execution results have not been independently verified.",

      lessons:
        "The residency provided practical experience in collaborative software engineering, feature-based frontend architecture, API integration, cross-functional communication and developing interconnected application features within a shared codebase.",
    },
  },

  {
    id: "maj-general-maintenance",
    name: "MAJ General Maintenance",
    category: "Client Website",
    status: "completed",

    description:
      "A deployed customer-facing website for a general maintenance business, built around real stakeholder requirements.",

    technologies: [
      "React",
      "TypeScript",
      "CSS",
      "Tailwind CSS",
      "EmailJS",
      "Vite",
    ],

    repositoryUrl: "https://github.com/CodingWithMBJ/MAJ-General-Maintenance",

    liveUrl: "https://maj-general-maintenance-three.vercel.app/",

    screenshots: [],

    caseStudy: {
      objective:
        "Deliver a responsive website that communicates the business's services, branding and project information to customers.",

      architecture:
        "Feature-based React architecture separating reusable components, structured content and feature-specific styles.",

      implementation:
        "Reusable typed components, responsive navigation, project showcases, gesture-driven testimonials, native FAQ accordions and an EmailJS quote-request form.",

      challenges:
        "Translating stakeholder requirements, branding and customer needs into a coherent responsive experience.",

      testing:
        "ESLint and TypeScript build configuration are present; automated regression results are not documented.",

      lessons:
        "The project demonstrates the importance of stakeholder communication and reusable components in delivering a business website.",
    },
  },

  {
    id: "the-dock",
    name: "The Dock",
    category: "Interactive Portfolio",
    status: "completed",

    repositoryUrl: "https://github.com/CodingWithMBJ/the-dock",

    liveUrl: "https://codingwithmbj.tech",

    screenshots: [],

    description:
      "An interactive software engineering portfolio featuring animated navigation, responsive technology exploration and an adaptive content workspace.",

    technologies: [
      "React",
      "TypeScript",
      "CSS",
      "Vite",
      "React Router",
      "Vitest",
      "Playwright",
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
        "83 automated tests passed during regression testing, including 28 unit tests, 36 core Chromium end-to-end tests, 9 project gallery tests, and 10 education credential tests.",

      lessons:
        "Separating application state from presentation and isolating animation responsibilities makes complex interfaces easier to maintain and debug.",
    },
  },

  {
    id: "e-commerce",
    name: "E-Commerce Web Application",
    category: "Web Application",
    status: "completed",

    description:
      "An e-commerce application featuring product interfaces, shopping cart functionality, authentication and persistent application data.",

    technologies: [
      "React",
      "TypeScript",
      "Firebase",
      "Firestore",
      "Redux Toolkit",
      "TanStack Query",
      "React Router",
      "Jest",
      "GitHub Actions",
      "Vite",
    ],

    screenshots: [],

    caseStudy: {
      objective:
        "Build an e-commerce experience with product browsing, cart functionality and authentication.",

      architecture:
        "Reusable components, routed pages, typed models, context providers and Firebase service modules. Redux Toolkit manages cart state and TanStack Query manages remote product data.",

      implementation:
        "Firebase authentication, protected routes, product CRUD, search and category filtering, session-persistent cart, profile management and Firestore order creation. No payment gateway is implemented.",

      challenges:
        "Coordinating shared application state, cart interactions and persistent data.",

      testing:
        "Five Jest and React Testing Library tests are present for search, filtering and cart integration. GitHub Actions is configured for testing, building and Vercel deployment; execution results are unverified.",

      lessons:
        "The project demonstrates shared state management and the integration of frontend interfaces with persistent application data.",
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
