import { useState, useRef, useEffect } from "react";

import type { ChangeEvent, FormEvent } from "react";

import { Send, LoaderCircle, CheckCircle2, AlertCircle } from "lucide-react";

import { initialContactForm, contactEndpoint } from "../data/contact";

import type { ContactFormData, SubmissionStatus } from "../types/contact.types";

const ContactForm = () => {
  const [formData, setFormData] = useState<ContactFormData>(initialContactForm);

  const [status, setStatus] = useState<SubmissionStatus>("idle");

  const [feedback, setFeedback] = useState("");

  const requestRef = useRef<AbortController | null>(null);

  const isSubmitting = status === "submitting";

  useEffect(() => {
    return () => {
      requestRef.current?.abort();
    };
  }, []);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    if (status === "success" || status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (requestRef.current || isSubmitting) {
      return;
    }

    const payload: ContactFormData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    if (
      !payload.name ||
      !payload.email ||
      !payload.subject ||
      !payload.message
    ) {
      setStatus("error");
      setFeedback("Please complete all fields.");
      return;
    }

    if (!contactEndpoint) {
      setStatus("error");

      setFeedback(
        "The contact form is not configured yet. Please contact me directly by email.",
      );

      return;
    }

    const controller = new AbortController();

    requestRef.current = controller;

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify(payload),

        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Message submission failed.");
      }

      if (controller.signal.aborted) {
        return;
      }

      setStatus("success");

      setFeedback("Thank you! Your message was submitted successfully.");

      setFormData(initialContactForm);
    } catch {
      if (controller.signal.aborted) {
        return;
      }

      setStatus("error");

      setFeedback(
        "Unable to send your message. Please try again or contact me directly by email.",
      );
    } finally {
      if (requestRef.current === controller) {
        requestRef.current = null;
      }
    }
  };

  return (
    <section
      className="contact-form-panel"
      aria-labelledby="contact-form-heading"
    >
      <header className="contact-form-header">
        <h2 id="contact-form-heading">Send me a message</h2>

        <p>
          Have an opportunity or a project in mind? I'd love to hear from you.
        </p>
      </header>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
        aria-busy={isSubmitting}
      >
        <fieldset disabled={isSubmitting}>
          <div className="contact-form-row">
            <div className="contact-form-field">
              <label htmlFor="contact-name">Your name</label>

              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Full name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                maxLength={100}
                required
              />
            </div>

            <div className="contact-form-field">
              <label htmlFor="contact-email">Email address</label>

              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                maxLength={254}
                required
              />
            </div>
          </div>

          <div className="contact-form-field">
            <label htmlFor="contact-subject">Subject</label>

            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="What would you like to discuss?"
              value={formData.subject}
              onChange={handleChange}
              maxLength={150}
              required
            />
          </div>

          <div className="contact-form-field">
            <label htmlFor="contact-message">Message</label>

            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell me a little about your opportunity..."
              value={formData.message}
              onChange={handleChange}
              rows={6}
              maxLength={3000}
              required
            />

            <span className="contact-character-count">
              {formData.message.length}/3000
            </span>
          </div>

          <button
            type="submit"
            className="contact-submit-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <LoaderCircle
                  className="contact-loading-icon"
                  size={20}
                  aria-hidden="true"
                />
                Sending message...
              </>
            ) : (
              <>
                Send message
                <Send size={18} aria-hidden="true" />
              </>
            )}
          </button>
        </fieldset>

        <div
          className="contact-form-feedback"
          aria-live="polite"
          aria-atomic="true"
        >
          {status === "success" && (
            <div className="contact-feedback-success">
              <CheckCircle2 size={20} aria-hidden="true" />

              <p>{feedback}</p>
            </div>
          )}

          {status === "error" && (
            <div className="contact-feedback-error">
              <AlertCircle size={20} aria-hidden="true" />

              <p>{feedback}</p>
            </div>
          )}
        </div>

        <p className="contact-form-note">
          Your contact information and message will be processed by Formspree
          for message delivery. Please do not include sensitive information.
        </p>
      </form>
    </section>
  );
};

export default ContactForm;
