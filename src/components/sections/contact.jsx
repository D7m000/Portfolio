import { useState } from "react";
import { FiGithub, FiMail, FiSend } from "react-icons/fi";
import { FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { useLang } from "../../hooks/useLang";

const contactLinks = [
  { label: "Email", href: "mailto:qabdulrahman67@gmail.com", icon: FiMail },
  { label: "GitHub", href: "https://github.com/D7h000", icon: FiGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdulrahman-al-qirshawi", icon: FaLinkedinIn },
  { label: "X", href: "https://x.com/_d7m____", icon: FaXTwitter },
  { label: "Instagram", href: "https://instagram.com/_d7m___", icon: FaInstagram },
];

export default function Contact() {
  const { t } = useLang();
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formsubmit.co/ajax/qabdulrahman67@gmail.com", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Message failed");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section-shell contact-section">
      <div className="section-heading">
        <p className="section-eyebrow">Connect</p>
        <h2>{t.contactSection.title}</h2>
        <p>{t.contactSection.subtitle}</p>
      </div>

      <div className="contact-layout pt-4">
        <form
          className="contact-form"
          action="https://formsubmit.co/qabdulrahman67@gmail.com"
          method="POST"
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="_subject" value="New message from D7M portfolio" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_template" value="table" />

          <label>
            <span>{t.name}</span>
            <input name="name" type="text" placeholder={t.contactSection.formName} required />
          </label>

          <label>
            <span>{t.email}</span>
            <input name="email" type="email" placeholder={t.contactSection.formEmail} required />
          </label>

          <label className="full-field">
            <span>{t.message}</span>
            <textarea name="message" placeholder={t.contactSection.formMessage} rows="6" required />
          </label>

          <button className="primary-button form-button" type="submit" disabled={status === "sending"}>
            <FiSend />
            {status === "sending" ? "Sending..." : t.sendMessage}
          </button>

          {status === "success" && (
            <p className="form-status success" role="status">
              Thanks! Your message has been sent.
            </p>
          )}

          {status === "error" && (
            <p className="form-status error" role="alert">
              Something went wrong. Please try again.
            </p>
          )}
        </form>

        <div className="contact-links-list">
          {contactLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                className="contact-card"
                key={item.label}
                href={item.href}
                target={item.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={item.label}
                title={item.label}
              >
                <Icon />
              </a>
            );
          })}
        </div>
      </div>
    </section>  
  );
}
