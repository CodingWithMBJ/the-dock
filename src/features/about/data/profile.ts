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
    "I'm a software developer passionate about transforming ideas into meaningful digital experiences. My background in technical customer care has strengthened my problem-solving, communication and troubleshooting abilities. I'm focused on building responsive frontend applications while developing a strong foundation in backend engineering.",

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
    subtitle: "Technical Customer Care",

    description:
      "My professional background in technical customer care has helped me develop a practical approach to understanding problems, investigating technical issues and communicating effective solutions.",

    highlights: [
      "Investigating and troubleshooting technical issues.",
      "Communicating technical information clearly.",
      "Managing and following up on customer support requests.",
      "Applying structured problem-solving approaches.",
    ],

    skills: [
      "Technical Support",
      "Troubleshooting",
      "Communication",
      "Problem Solving",
      "Customer Care",
    ],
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
    subtitle: "Continuous Professional Development",

    description:
      "I follow a structured, project-based approach to learning software engineering, combining technical study with practical implementation, debugging, testing and documentation.",

    highlights: [
      "Frontend engineering and modern web development.",
      "Object-oriented programming and software design.",
      "Data structures, algorithms and problem solving.",
      "Relational databases and backend development.",
    ],

    skills: [
      "Web Development",
      "Software Engineering",
      "Data Structures",
      "Database Fundamentals",
      "Continuous Learning",
    ],
  },
};
