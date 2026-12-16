import { credentials } from "../data/credentials";
import CredentialCard from "./CredentialCard";
import "../styles/EducationCredentials.css";

export default function EducationCredentials() {
  return (
    <section className="education-credentials" aria-label="Education credentials">
      <h3>Education & Certifications</h3>
      {credentials.map((credential) => <CredentialCard key={credential.id} credential={credential} />)}
    </section>
  );
}
