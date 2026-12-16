import EducationCredentials from "./EducationCredentials";
import {
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";

import { profileSections } from "../data/profile";

import type { ProfileTab } from "../types/profile.types";

interface ProfileDetailsProps {
  activeTab: ProfileTab;
}

const sectionIcons = {
  experience: BriefcaseBusiness,
  journey: Code2,
  education: GraduationCap,
};

const ProfileDetails = ({ activeTab }: ProfileDetailsProps) => {
  const content = profileSections[activeTab];

  const Icon = sectionIcons[activeTab];

  return (
    <section className="profile-details" aria-label={content.title}>
      <header className="profile-details-header">
        <div className="profile-section-icon">
          <Icon size={28} aria-hidden="true" />
        </div>

        <div>
          <p className="profile-eyebrow">{content.subtitle}</p>

          <h2>{content.title}</h2>
        </div>
      </header>

      <p className="profile-description">{content.description}</p>

      {activeTab === "education" ? <EducationCredentials /> : (
      <div className="profile-highlights">
        <h3>Highlights</h3>

        <ul>
          {content.highlights.map((highlight) => (
            <li key={highlight}>
              <CheckCircle2 size={17} aria-hidden="true" />

              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      )}

      <div className="profile-skills">
        <h3>Skills & Focus Areas</h3>

        <ul>
          {content.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ProfileDetails;
