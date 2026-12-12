import { BookOpen } from "lucide-react";

const ComingSoonOverlay = () => {
  return (
    <div
      className="blog-coming-soon-overlay"
      role="region"
      aria-labelledby="blog-coming-soon-title"
    >
      <div className="blog-coming-soon-content">
        <div className="blog-coming-soon-icon">
          <BookOpen size={38} strokeWidth={1.5} aria-hidden="true" />
        </div>

        <span className="blog-coming-soon-eyebrow">Engineering Journal</span>

        <h2 id="blog-coming-soon-title">Coming Soon</h2>

        <p>
          Engineering insights, project breakdowns, and lessons from my journey
          as a software engineer.
        </p>

        <span className="blog-coming-soon-brand">CodingWithMBJ</span>
      </div>
    </div>
  );
};

export default ComingSoonOverlay;
