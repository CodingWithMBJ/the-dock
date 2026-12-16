import { Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import ResumeCard from "./ResumeCard";
import type { ProfessionalProfileData } from "../types/profile.types";

interface ProfessionalProfileProps {
  profile: ProfessionalProfileData;
}

const ProfessionalProfile = ({ profile }: ProfessionalProfileProps) => {
  return (
    <aside className="professional-profile">
      <div className="profile-identity">
        <div className="profile-avatar" aria-hidden="true">{profile.initials}</div>
        <div className="profile-identity-text">
          <p className="profile-eyebrow">{profile.brand}</p>
          <h1>{profile.name}</h1>
          <p className="profile-role">{profile.role}</p>
        </div>
      </div>
      <div className="profile-biography">
        <h2>About me</h2>
        <p>{profile.biography}</p>
      </div>
      <nav className="profile-links" aria-label="Professional profile links">
        <a href={profile.github} target="_blank" rel="noopener noreferrer">
          <SiGithub size={20} aria-hidden="true" /> GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          <FaLinkedin size={20} aria-hidden="true" /> LinkedIn
        </a>
        <a href={`mailto:${profile.email}`}>
          <Mail size={20} aria-hidden="true" /> Email
        </a>
      </nav>
      <ResumeCard />
    </aside>
  );
};

export default ProfessionalProfile;
