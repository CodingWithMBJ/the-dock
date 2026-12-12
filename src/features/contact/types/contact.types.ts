export type ContactPlatform = "email" | "linkedin" | "github" | "resume";

export interface ProfessionalLink {
  id: ContactPlatform;
  label: string;
  description: string;
  href: string;
  external: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type SubmissionStatus = "idle" | "submitting" | "success" | "error";
