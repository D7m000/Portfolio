import { FiCheckCircle } from "react-icons/fi";
import { useLang } from "../../hooks/useLang";

export default function About() {
  const { t } = useLang();

  return (
    <section id="about" className="section-shell about-section">
      <div>
        <p className="section-eyebrow">Profile</p>
        <h2>{t.aboutSection.title}</h2>
      </div>

      <div className="about-panel">
        <p>{t.aboutSection.body}</p>
        <div className="about-highlights">
          {t.aboutSection.highlights.map((highlight) => (
            <span key={highlight}>
              <FiCheckCircle />
              {highlight}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
