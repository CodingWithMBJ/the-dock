import type { ProfessionalLink, ContactFormData } from "../types/contact.types";

export const contactProfile = {
  name: "Mohamed Jalloh",
  brand: "CodingWithMBJ",
  heading: "Let's connect.",
  description:
    "I'm open to frontend development opportunities, professional connections and interesting software projects.",
  availability: "Open to opportunities",
};

export const professionalLinks: ProfessionalLink[] = [
  {
    id: "email",
    label: "Email",
    description: "codingwithmbj@gmail.com",
    href: "mailto:codingwithmbj@gmail.com",
    external: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    description: "Professional profile",
    href: "https://www.linkedin.com/in/abooabdillaahmbj/",
    external: true,
  },
  {
    id: "github",
    label: "GitHub",
    description: "CodingWithMBJ",
    href: "https://github.com/CodingWithMBJ",
    external: true,
  },
];

export const initialContactForm: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export const contactEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT ?? "";
