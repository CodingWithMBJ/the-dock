import { useState } from "react";
import { GraduationCap, ChevronDown } from "lucide-react";
import type { EducationCredential } from "../types/profile.types";
import CredentialDialog from "./CredentialDialog";

export default function CredentialCard({ credential }: { credential: EducationCredential }) {
  const [viewing, setViewing] = useState(false);
  return (
    <details className="credential-card">
      <summary>
        <GraduationCap size={24} aria-hidden="true" />
        <span className="credential-heading">
          <strong>{credential.issuer}</strong>
          <span>{credential.title}</span>
          <small>{credential.date}</small>
        </span>
        <ChevronDown className="credential-chevron" size={18} aria-hidden="true" />
      </summary>
      <div className="credential-content">
        {credential.credentialId && <p>Credential ID: {credential.credentialId}</p>}
        {!!credential.skills?.length && <div className="profile-skills"><h4>Associated skills</h4><ul>{credential.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div>}
        {!credential.certificate && <p>Certificate preview not yet available.</p>}
        <div className="credential-actions">
          {credential.certificate && <button type="button" onClick={() => setViewing(true)}>View certificate</button>}
          {credential.verificationUrl && <a href={credential.verificationUrl} target="_blank" rel="noopener noreferrer">Verify credential (new tab)</a>}
        </div>
      </div>
      {viewing && credential.certificate && <CredentialDialog credential={credential} onClose={() => setViewing(false)} />}
    </details>
  );
}
