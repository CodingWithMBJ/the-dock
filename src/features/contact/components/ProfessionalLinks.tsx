import { Mail, ArrowUpRight, FileText } from "lucide-react";

import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

import { contactProfile, professionalLinks } from "../data/contact";

import type { ContactPlatform } from "../types/contact.types";

const platformIcons = {
  email: Mail,
  linkedin: FaLinkedin,
  github: SiGithub,
  resume: FileText,
} satisfies Record<ContactPlatform, React.ElementType>;

const ProfessionalLinks = () => {
  return (
    <aside className="contact-profile">
      <header className="contact-profile-header">
        <p className="contact-eyebrow">{contactProfile.brand}</p>

        <h1>{contactProfile.heading}</h1>

        <p className="contact-profile-description">
          {contactProfile.description}
        </p>
      </header>

      <div className="contact-availability">
        <span className="contact-availability-indicator" aria-hidden="true" />

        <span>{contactProfile.availability}</span>
      </div>

      <nav
        className="contact-professional-links"
        aria-label="Professional contact links"
      >
        {professionalLinks.map((link) => {
          const Icon = platformIcons[link.id];

          return (
            <a
              key={link.id}
              className="contact-professional-link"
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
            >
              <div className="contact-link-icon">
                <Icon size={22} aria-hidden="true" />
              </div>

              <div className="contact-link-content">
                <span className="contact-link-label">{link.label}</span>

                <span className="contact-link-description">
                  {link.description}
                </span>
              </div>

              <ArrowUpRight
                className="contact-link-arrow"
                size={18}
                aria-hidden="true"
              />
            </a>
          );
        })}
      </nav>

      <footer className="contact-profile-footer">
        <p>
          Always interested in learning, building and connecting with other
          professionals.
        </p>
      </footer>
    </aside>
  );
};

export default ProfessionalLinks;
