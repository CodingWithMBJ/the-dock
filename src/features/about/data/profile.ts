import type {
  ProfileTab,
  ProfileTabItem,
  ProfileSection,
  ProfessionalProfileData,
} from "../types/profile.types";

export const professionalProfile: ProfessionalProfileData = {
  name: "Mohamed Jalloh",
  brand: "CodingWithMBJ",
  initials: "MJ",
  role: "Software Engineer",

  biography:
    "I'm a frontend-focused software engineer building responsive, accessible and maintainable web applications. My background in software engineering, coding instruction and enterprise IT support shapes how I solve problems, communicate technical ideas and build around user needs. I work with React, TypeScript and modern CSS, with additional experience in REST APIs, relational databases, authentication and testing.",

  github: "https://github.com/CodingWithMBJ",

  linkedin: "https://www.linkedin.com/in/abooabdillaahmbj/",

  email: "codingwithmbj@gmail.com",
};

export const profileTabs: ProfileTabItem[] = [
  {
    id: "experience",
    label: "Experience",
  },
  {
    id: "journey",
    label: "Journey",
  },
  {
    id: "education",
    label: "Education",
  },
];

export const profileSections: Record<ProfileTab, ProfileSection> = {
  experience: {
    title: "Professional Experience",
    subtitle: "Engineering, Instruction & IT Support",
    description:
      "My experience combines practical application development, technical education and enterprise troubleshooting.",
    highlights: [
      "Software Engineering Trainee — Coding Temple (Oct 2025 – May 2026, Remote): developed frontend and full-stack applications, REST APIs, authentication, reusable components, tests and CI/CD workflows.",
      "Coding Instructor — New Vision Foundation (Apr 2025 – Jun 2025, Hybrid): taught HTML, JavaScript, debugging and programming fundamentals through practical exercises.",
      "Senior Assistant Help Desk Technician — DXC Technology (Jul 2023 – Sep 2024, Remote): diagnosed hardware, software and application issues and collaborated with enterprise technical teams.",
    ],
    skills: ["React", "JavaScript", "Technical Instruction", "Troubleshooting", "Communication", "Problem Solving"],
  },

  journey: {
    title: "Engineering Journey",
    subtitle: "From Ideas to Applications",

    description:
      "My software engineering journey focuses on building practical applications, understanding how software works and developing maintainable solutions through hands-on experience.",

    highlights: [
      "Building responsive applications with React and TypeScript.",
      "Developing interactive interfaces using JavaScript and CSS.",
      "Applying component architecture and state management.",
      "Strengthening backend foundations through Java and SQL.",
    ],

    skills: ["React", "TypeScript", "JavaScript", "CSS", "Java", "SQL", "Git"],
  },

  education: {
    title: "Education & Learning",
    subtitle: "Certificates & Continuous Learning",
    description:
      "Formal software engineering training and professional certificates complement my ongoing project-based learning.",
    highlights: [
      "Coding Temple — Certificate, Software Engineering (Oct 2025 – May 2026).",
      "Meta — Front-End Developer Professional Certificate (Nov 2024 – Jul 2025).",
      "IBM — DevOps, Cloud, and Agile Foundations Specialization (May 2025).",
    ],
    skills: ["Frontend Engineering", "Software Engineering", "DevOps", "Cloud Foundations", "Agile"],
  },
};
