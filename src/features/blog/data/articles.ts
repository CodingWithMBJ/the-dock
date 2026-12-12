import type { Article, BlogCategory } from "../types/blog.types";

export const blogCategories: BlogCategory[] = [
  "All",
  "Frontend",
  "Backend",
  "Project Logs",
  "Lessons Learned",
];

export const articles: Article[] = [
  {
    id: "building-the-dock",
    title: "Building The Dock",
    description:
      "From interaction design and architecture to building an interactive developer portfolio.",
    category: "Project Logs",
    status: "planned",
    tags: ["React", "TypeScript", "CSS", "Architecture"],
    content: [
      {
        type: "paragraph",
        text: "This article will document the development of The Dock, an interactive portfolio designed around a persistent navigation experience.",
      },
      {
        type: "heading",
        text: "The objective",
      },
      {
        type: "paragraph",
        text: "Explore how a portfolio can combine purposeful interaction design, maintainable architecture, accessibility, and responsive behavior.",
      },
      {
        type: "heading",
        text: "Topics to explore",
      },
      {
        type: "list",
        items: [
          "Planning the application architecture",
          "Managing animation lifecycles",
          "Building reusable React components",
          "Supporting desktop and mobile interactions",
          "Testing complex user interactions",
        ],
      },
    ],
  },

  {
    id: "reusable-react-hooks",
    title: "Building Reusable React Hooks",
    description:
      "Separating reusable application behavior from component presentation.",
    category: "Frontend",
    status: "planned",
    tags: ["React", "Hooks", "TypeScript"],
    content: [
      {
        type: "paragraph",
        text: "This article will explore how custom hooks can encapsulate reusable behavior across React components.",
      },
      {
        type: "heading",
        text: "One hook, different behaviors",
      },
      {
        type: "paragraph",
        text: "The Dock uses configurable long-press interactions for unlocking the portfolio and returning to the intro.",
      },
      {
        type: "code",
        language: "tsx",
        code: `useLongPress({
  duration: 3000,
  onShortPress: toggleTheme,
  onLongPress: onUnlock,
});`,
      },
      {
        type: "paragraph",
        text: "The same hook can be configured with different durations and callbacks without duplicating the gesture-handling logic.",
      },
    ],
  },

  {
    id: "ui-animation-state-machines",
    title: "Managing Complex UI Animations",
    description:
      "Coordinating animation sequences using explicit states and transitions.",
    category: "Frontend",
    status: "planned",
    tags: ["React", "Reducers", "CSS", "State Machines"],
    content: [
      {
        type: "paragraph",
        text: "This article will explore the challenges of coordinating navigation, opening animations, and interrupted user interactions.",
      },
      {
        type: "heading",
        text: "Explicit lifecycle states",
      },
      {
        type: "code",
        language: "ts",
        code: `type LifecyclePhase =
  | "idle"
  | "dock-positioning"
  | "section-entering"
  | "section-active"
  | "section-exiting"
  | "dock-returning";`,
      },
      {
        type: "paragraph",
        text: "Explicit lifecycle states help describe what the interface is currently doing and which transitions are permitted.",
      },
    ],
  },

  {
    id: "building-my-cart-share",
    title: "Building My Cart Share",
    description:
      "Exploring browser extension architecture, cart extraction, and local storage.",
    category: "Project Logs",
    status: "planned",
    tags: ["JavaScript", "Chrome Extensions", "Browser APIs"],
    content: [
      {
        type: "paragraph",
        text: "My Cart Share is a browser extension project focused on saving and eventually sharing shopping cart information.",
      },
      {
        type: "heading",
        text: "Topics to explore",
      },
      {
        type: "list",
        items: [
          "Chrome extension architecture",
          "Content scripts",
          "Message passing",
          "Structured cart data",
          "Browser storage",
        ],
      },
    ],
  },

  {
    id: "java-to-spring-boot",
    title: "My Journey from Java to Spring Boot",
    description:
      "Building backend engineering foundations through structured learning and practical projects.",
    category: "Backend",
    status: "planned",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Backend"],
    content: [
      {
        type: "paragraph",
        text: "This article will document my ongoing journey toward backend software engineering.",
      },
      {
        type: "heading",
        text: "Learning foundations",
      },
      {
        type: "list",
        items: [
          "Java fundamentals",
          "Object-oriented programming",
          "Data structures and algorithms",
          "Relational databases",
          "Software design",
          "Spring Boot application development",
        ],
      },
    ],
  },

  {
    id: "thinking-like-an-engineer",
    title: "Learning to Think Like a Software Engineer",
    description:
      "Moving beyond tutorials toward independent problem-solving, planning, and implementation.",
    category: "Lessons Learned",
    status: "planned",
    tags: ["Learning", "Problem Solving", "Engineering"],
    content: [
      {
        type: "paragraph",
        text: "This article will reflect on the transition from following tutorials to understanding, designing, and independently implementing software.",
      },
      {
        type: "heading",
        text: "The learning process",
      },
      {
        type: "list",
        items: [
          "Understand the problem",
          "Identify requirements",
          "Plan the implementation",
          "Build incrementally",
          "Debug and test",
          "Review and explain decisions",
        ],
      },
    ],
  },
];
