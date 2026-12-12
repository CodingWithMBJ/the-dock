import ProfessionalLinks from "./components/ProfessionalLinks";
import ContactForm from "./components/ContactForm";

import "./styles/Contact.css";

const Contact = () => {
  return (
    <section
      className="contact-workspace"
      aria-label="Professional contact information"
    >
      <ProfessionalLinks />

      <ContactForm />
    </section>
  );
};

export default Contact;
