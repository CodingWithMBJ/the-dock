import { ChevronLeft, ChevronRight, Mail, RotateCcw } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { useLayoutEffect, useRef } from "react";

import "../styles/IntroCard.css";
import type { StackPhase, StackSelection } from "../types/stack.types";

interface IntroCardProps {
  onStackSelect: (selection: StackSelection) => void;
  onPositionComplete: () => void;
  activeStack: StackSelection;
  phase: StackPhase;
}

const IntroCard = ({
  onStackSelect,
  onPositionComplete,
  activeStack,
  phase,
}: IntroCardProps) => {
  const articleRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (phase !== "intro-positioning") return;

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
  }, [activeStack, phase, onPositionComplete]);

  return (
    <article className="intro-card" ref={articleRef}>
      <header>
        <p>CodingWithMBJ</p>
        <h1>Mohamed Jalloh</h1>
        <p>Software Engineer</p>

        <div className="intro-description">
          <p>I engineer ideas with my code</p>
        </div>
      </header>

      <nav className="professional-links" aria-label="professional-links">
        <ul>
          <li>
            <a href="https://github.com/CodingWithMBJ" aria-label="Github">
              <SiGithub size={24} className="social-icon" />
              GitHub
            </a>
          </li>

          <li>
            <a
              href="https://www.linkedin.com/in/abooabdillaahmbj/"
              aria-label="Linkedin"
            >
              <FaLinkedin size={24} className="social-icon" />
              Linkedin
            </a>
          </li>

          <li>
            <a href="mailto:codingwithmbj@gmail.com" aria-label="Email">
              <Mail size={24} className="social-icon" />
              Mail
            </a>
          </li>

          {/* <li>
            <a href="" aria-label="Resume">
              <FileText size={24} className="social-icon" />
              Resume
            </a>
          </li> */}
        </ul>
      </nav>

      <div className="intro-controls">
        <button type="button" onClick={() => onStackSelect("backend")}>
          <ChevronLeft className="icon" />
          Backend
        </button>

        <button
          type="button"
          onClick={() => onStackSelect("neutral")}
          aria-label="Reset stack exploration"
        >
          <RotateCcw className="icon" />
        </button>

        <button type="button" onClick={() => onStackSelect("frontend")}>
          Frontend
          <ChevronRight className="icon" />
        </button>
      </div>
    </article>
  );
};

export default IntroCard;
