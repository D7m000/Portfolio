import { FiArrowUpRight, FiGithub, FiMail } from "react-icons/fi";
import { FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { useLang } from "../../hooks/useLang";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/D7m000", icon: FiGithub },
  { label: "X", href: "https://x.com/_d7m____", icon: FaXTwitter },
  { label: "Instagram", href: "https://instagram.com/_d7m___", icon: FaInstagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdulrahman-al-qirshawi", icon: FaLinkedinIn },
];

export default function Hero() {
  const { t } = useLang();

  return (
    <section id="hero" className="hero-section section-shell">
      <div className="hero-copy">
        <p className="section-eyebrow">{t.hero.eyebrow}</p>
        <h1>{t.hero.title}</h1>
        <h2>{t.hero.subtitle}</h2>
        <p>{t.hero.description}</p>

        <div className="hero-actions">
          <a className="primary-button" href="#contact">
            <FiMail />
            {t.letsTalk}
          </a>
          <a className="ghost-button" href="#projects">
            {t.viewProjects}
            <FiArrowUpRight />
          </a>
        </div>

        <div className="social-row" aria-label="Social links">
          {socialLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label}>
                <Icon />
              </a>
            );
          })}
        </div>
      </div>

      <div className="hero-visual text-hero-visual" aria-hidden="true">
        <div className="hero-code-card">
          <span>const developer = &#123;</span>
          <strong>name: "Abdulrahman",</strong>
          <strong>focus: "Frontend",</strong>
          <strong>stack: ["React", "TypeScript"],</strong>
          <span>&#125;;</span>
        </div>
        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />
        <span className="hero-shape hero-square hero-square-one" />
        <span className="hero-shape hero-square hero-square-two" />
        <span className="hero-shape hero-triangle hero-triangle-one" />
        <span className="hero-shape hero-triangle hero-triangle-two" />
        <div className="hero-stat">
          <span>+10</span>
          <small>{t.projects}</small>
        </div>
      </div>
    </section>
  );
}
