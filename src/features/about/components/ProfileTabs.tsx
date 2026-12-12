import { BriefcaseBusiness, Code2, GraduationCap } from "lucide-react";

import { profileTabs } from "../data/profile";

import type { ProfileTab } from "../types/profile.types";

interface ProfileTabsProps {
  activeTab: ProfileTab;
  onTabSelect: (tab: ProfileTab) => void;
}

const tabIcons = {
  experience: BriefcaseBusiness,
  journey: Code2,
  education: GraduationCap,
};

const ProfileTabs = ({ activeTab, onTabSelect }: ProfileTabsProps) => {
  return (
    <div
      className="profile-tabs"
      role="group"
      aria-label="Professional profile categories"
    >
      {profileTabs.map((tab) => {
        const Icon = tabIcons[tab.id];

        return (
          <button
            key={tab.id}
            type="button"
            className="profile-tab"
            aria-pressed={activeTab === tab.id}
            onClick={() => onTabSelect(tab.id)}
          >
            <Icon size={18} aria-hidden="true" />

            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default ProfileTabs;
