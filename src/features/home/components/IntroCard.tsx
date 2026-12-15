import {
  ChevronLeft,
  ChevronRight,
  Mail,
  RotateCcw,
  Monitor,
  Server,
} from "lucide-react";

import { FaLinkedin } from "react-icons/fa";
import { SiGithub } from "react-icons/si";

import { useLayoutEffect, useRef } from "react";

import "../styles/IntroCard.css";

import type { StackPhase, StackSelection } from "../types/stack.types";

interface IntroCardProps {
  onStackSelect: (selection: StackSelection) => void;
  onPositionComplete?: () => void;
  activeStack: StackSelection;
  phase: StackPhase;
  isCompact?: boolean;
}

const introContent = {
  neutral: {
    title: "Mohamed Jalloh",
    subtitle: "Software Engineer",
    description:
      "I build responsive, accessible web applications with React, TypeScript and modern CSS.",
    icon: null,
  },

  backend: {
    title: "Backend Engineering",
    subtitle: "Application Logic & Data",
    description:
      "Experience with REST APIs and relational databases, while deepening my Java and Spring Boot skills.",
    icon: Server,
  },

  frontend: {
    title: "Frontend Engineering",
    subtitle: "Interfaces & Experiences",
    description:
      "Building responsive, accessible and interactive web experiences.",
    icon: Monitor,
  },
};

const IntroCard = ({
  onStackSelect,
  onPositionComplete,
  activeStack,
  phase,
  isCompact = false,
}: IntroCardProps) => {
  const articleRef = useRef<HTMLElement>(null);

  const isNeutral = activeStack === "neutral";

  const content = introContent[activeStack];

  const ContentIcon = content.icon;

  useLayoutEffect(() => {
    if (isCompact || phase !== "intro-positioning" || !onPositionComplete) {
      return;
    }

    const element = articleRef.current;

    if (!element) return;

    let cancelled = false;

    const observeTransitions = async () => {
      while (!cancelled) {
        const unfinishedTransitions = element
          .getAnimations()
          .filter(
            (animation) =>
              animation instanceof CSSTransition &&
              (animation.transitionProperty === "width" ||
                animation.transitionProperty === "margin-left") &&
              animation.playState !== "finished" &&
              animation.playState !== "idle",
          );

        if (unfinishedTransitions.length === 0) {
          onPositionComplete();
          return;
        }

        await Promise.allSettled(
          unfinishedTransitions.map((transition) => transition.finished),
        );
      }
    };

    void observeTransitions();

    return () => {
      cancelled = true;
    };
  }, [activeStack, phase, onPositionComplete, isCompact]);

  return (
    <article
      className="intro-card"
      ref={articleRef}
      data-mode={activeStack}
      data-compact={isCompact}
    >
      <header>
        <p className="intro-brand">CodingWithMBJ</p>

        {ContentIcon && (
          <ContentIcon className="intro-stack-icon" aria-hidden="true" />
        )}

        <h1>{content.title}</h1>

        <p className="intro-subtitle">{content.subtitle}</p>

        <div className="intro-description">
          <p>{content.description}</p>
        </div>
      </header>

      {isNeutral && (
        <nav className="professional-links" aria-label="Professional links">
          <ul>
            <li>
              <a href="https://github.com/CodingWithMBJ" aria-label="GitHub">
                <SiGithub
                  size={24}
                  className="social-icon"
                  aria-hidden="true"
                />
                GitHub
              </a>
            </li>

            <li>
              <a
                href="https://www.linkedin.com/in/abooabdillaahmbj/"
                aria-label="LinkedIn"
              >
                <FaLinkedin
                  size={24}
                  className="social-icon"
                  aria-hidden="true"
                />
                LinkedIn
              </a>
            </li>

            <li>
              <a href="mailto:codingwithmbj@gmail.com" aria-label="Email">
                <Mail size={24} className="social-icon" aria-hidden="true" />
                Mail
              </a>
            </li>
          </ul>
        </nav>
      )}

      <div className="intro-controls">
        <button
          type="button"
          onClick={() => onStackSelect("backend")}
          aria-pressed={isCompact ? undefined : activeStack === "backend"}
          aria-haspopup={isCompact ? "dialog" : undefined}
        >
          <ChevronLeft className="icon" aria-hidden="true" />
          Backend
        </button>

        {!isCompact && !isNeutral && (
          <button
            type="button"
            onClick={() => onStackSelect("neutral")}
            aria-label="Reset stack exploration"
          >
            <RotateCcw className="icon" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={() => onStackSelect("frontend")}
          aria-pressed={isCompact ? undefined : activeStack === "frontend"}
          aria-haspopup={isCompact ? "dialog" : undefined}
        >
          Frontend
          <ChevronRight className="icon" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
};

export default IntroCard;
