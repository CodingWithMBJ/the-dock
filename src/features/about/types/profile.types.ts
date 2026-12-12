export type ProfileTab = "experience" | "journey" | "education";

export interface ProfileTabItem {
  id: ProfileTab;
  label: string;
}

export interface ProfileSection {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  skills: string[];
}

export interface ProfessionalProfileData {
  name: string;
  brand: string;
  initials: string;
  role: string;
  biography: string;
  github: string;
  linkedin: string;
  email: string;
}
