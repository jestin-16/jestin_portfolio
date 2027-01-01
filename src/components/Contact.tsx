import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRight, Check, CircleAlert, Copy, Github, Linkedin, LoaderCircle, MapPin, Send } from "lucide-react";
import { useFirebase } from "../context/FirebaseContext";
import { reveal } from "../lib/reveal";
import SectionHeading from "./SectionHeading";

const emptyForm = { name: "", email: "", subject: "", message: "" };
type Field = keyof typeof emptyForm;
type Errors = Partial<Record<Field, string>>;

const fields: { name: Field; label: string; placeholder: string; maxLength: number }[] = [
  { name: "name", label: "Your name", placeholder: "Full name", maxLength: 150 },
  { name: "email", label: "Email address", placeholder: "you@example.com", maxLength: 150 },
  { name: "subject", label: "Subject", placeholder: "Project, role, or question", maxLength: 300 },
  { name: "message", label: "Message", placeholder: "Tell me what you have in mind…", maxLength: 5000 },
];

function fieldError(input: HTMLInputElement | HTMLTextAreaElement) {
  if (!input.value.trim()) {
    if (input.name === "name") return "Enter your name.";
    if (input.name === "email") return "Enter your email address.";
    if (input.name === "message") return "Write a message before sending.";
  }
  if (input.validity.typeMismatch) return "Use an address like you@example.com.";
}

export default function Contact() {
  const { bio, submitMessage } = useFirebase();
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [contactStatus, setContactStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sending = contactStatus === "loading";

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
  }, []);

  const handleCopyEmail = async () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText(bio.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
    copyTimer.current = setTimeout(() => setCopyStatus("idle"), 3000);
  };

  const handleFormInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData(current => ({ ...current, [name]: value }));
    if (errors[name as Field]) {
      const error = fieldError(event.target);
      setErrors(current => ({ ...current, [name]: error }));
    }
    if (!sending) setContactStatus("idle");
  };

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    const nextErrors: Errors = {};
    let firstInvalid: HTMLInputElement | HTMLTextAreaElement | undefined;
    for (const { name } of fields) {
      const input = event.currentTarget.elements.namedItem(name);
      if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement)) continue;
      const error = fieldError(input);
      if (error) {
        nextErrors[name] = error;
        firstInvalid ??= input;
      }
    }
    setErrors(nextErrors);
    if (firstInvalid) {
      setContactStatus("idle");
      firstInvalid.focus();
      return;
    }

    setContactStatus("loading");
    const { name, email, subject, message } = formData;
    try {
      await submitMessage(name, email, subject, message);
    } catch {
      setContactStatus("error");
      return;
    }
    // Firestore is the inbox. A failed secondary notification should not prompt a duplicate send.
    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    }).catch(() => {});
    setContactStatus("success");
    setFormData(emptyForm);
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="portfolio-section">
      <div className="wrap contact-layout">
        <div ref={reveal} className="contact-copy">
          <SectionHeading id="contact" label="07 / Contact" title="Let’s talk" />
          <p className="description">Hiring a backend engineer or building something new? I’d love to hear about it.</p>
          <div className="email-row">
            <a href={`mailto:${bio.email}`} className="contact-email">
              <span>{bio.email}</span><ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <button type="button" onClick={handleCopyEmail} aria-label="Copy email address" title="Copy email address">
              {copyStatus === "copied" ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
          <p role="status" className="copy-feedback">
            {copyStatus === "copied" ? "Email address copied." : copyStatus === "error" ? "Select the address to copy it manually." : ""}
          </p>
          <div className="contact-links">
            <span><MapPin size={16} />{bio.location}</span>
            <a href={bio.socials.github} target="_blank" rel="noopener noreferrer" className="contact-social"><Github size={16} />GitHub</a>
            {bio.socials.linkedin?.match(/linkedin\.com\/in\/.+/) && <a href={bio.socials.linkedin} target="_blank" rel="noopener noreferrer" className="contact-social"><Linkedin size={16} />LinkedIn</a>}
          </div>
          <div className="contact-art" aria-hidden="true">
            <svg viewBox="0 0 360 156" fill="none">
              <path className="mail-trail" d="M5 104C74 161 155 68 92 59C55 54 63 136 158 103Q190 92 217 64" stroke="currentColor" strokeWidth="2" strokeDasharray="4 7" strokeLinecap="round"/>
              <path d="M42 28h4v6h6v4h-6v6h-4v-6h-6v-4h6zM326 106h4v6h6v4h-6v6h-4v-6h-6v-4h6zM156 38h3v4h4v3h-4v4h-3v-4h-4v-3h4z" fill="currentColor" />
            </svg>
            <div className="pixel-item" data-art="mail" />
          </div>
        </div>

        <form ref={reveal} onSubmit={handleFormSubmit} noValidate aria-label="Send Jestin a message" aria-busy={sending} className="contact-form">
          <fieldset disabled={sending}>
            <legend className="sr-only">Your message details</legend>
            {fields.map(({ name, label, placeholder, maxLength }) => {
              const error = errors[name];
              const props = {
                id: `contact-${name}`, name, placeholder, maxLength, required: name !== "subject",
                value: formData[name], onChange: handleFormInputChange,
                "aria-invalid": Boolean(error),
                "aria-describedby": error ? `${name}-error` : undefined,
              };
              return (
                <div className="contact-field" key={name}>
                  <label htmlFor={props.id}>
                    {label}
                    {name === "subject" && <span>Optional</span>}
                    {name === "message" && <span aria-hidden="true">{formData.message.length} / {maxLength}</span>}
                  </label>
                  {name === "message"
                    ? <textarea {...props} rows={4} />
                    : <input {...props} type={name === "email" ? "email" : "text"} autoComplete={name === "subject" ? undefined : name} />}
                  {error && <p id={props["aria-describedby"]} className="contact-error"><CircleAlert size={14} aria-hidden="true" />{error}</p>}
                </div>
              );
            })}
          </fieldset>
          <div role="status">
            {contactStatus === "success" && <p className="contact-success"><Check size={18} />Thanks for reaching out! I received your message.</p>}
            {contactStatus === "error" && <p className="contact-error"><CircleAlert size={16} />Your message couldn’t be sent. Try again or email me directly.</p>}
          </div>
          <button type="submit" disabled={sending} className="primary">
            {sending ? "Sending…" : "Send message"}
            {sending ? <LoaderCircle size={17} className="animate-spin" /> : <Send size={17} />}
          </button>
        </form>
      </div>
    </section>
  );
}
