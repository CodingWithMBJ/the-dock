import { useState } from "react";

import ProfessionalProfile from "./components/ProfessionalProfile";
import ProfileTabs from "./components/ProfileTabs";
import ProfileDetails from "./components/ProfileDetails";

import { professionalProfile } from "./data/profile";

import type { ProfileTab } from "./types/profile.types";

import "./styles/About.css";

const About = () => {
  const [activeTab, setActiveTab] = useState<ProfileTab>("experience");

  return (
    <section className="about-workspace" aria-label="About Mohamed Jalloh">
      <ProfessionalProfile profile={professionalProfile} />

      <div className="about-content">
        <ProfileTabs activeTab={activeTab} onTabSelect={setActiveTab} />

        <ProfileDetails key={activeTab} activeTab={activeTab} />
      </div>
    </section>
  );
};

export default About;
