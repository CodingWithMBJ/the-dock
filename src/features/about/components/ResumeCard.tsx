import { useState } from "react";
import { Download, Eye, FileText } from "lucide-react";
import ResumeDialog from "./ResumeDialog";
import "../styles/Resume.css";

const resumeUrl = `${import.meta.env.BASE_URL}documents/Mohamed-Jalloh-Resume.pdf`;

export default function ResumeCard() {
  const [viewing, setViewing] = useState(false);

  return (
    <section className="resume-section" aria-label="Résumé">
      <h2>Résumé</h2>
      <div className="resume-card">
        <div className="resume-document">
          <FileText size={28} aria-hidden="true" />
          <div>
            <h3>Software Engineering Résumé</h3>
            <p>PDF document</p>
          </div>
        </div>
        <div className="resume-actions">
          <button type="button" aria-haspopup="dialog" onClick={() => setViewing(true)}>
            <Eye size={18} aria-hidden="true" /> View résumé
          </button>
          <a href={resumeUrl} download="Mohamed-Jalloh-Resume.pdf">
            <Download size={18} aria-hidden="true" /> Download PDF
          </a>
        </div>
      </div>
      {viewing && <ResumeDialog src={resumeUrl} onClose={() => setViewing(false)} />}
    </section>
  );
}
