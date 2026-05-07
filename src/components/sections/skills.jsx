import { skills } from "../../data/skills";
import { useLang } from "../../hooks/useLang";

export default function Skills() {
  const { t } = useLang();

  return (
    <section id="skills" className="section-shell stacked-section">
      <div className="section-heading">
        <p className="section-eyebrow">Toolkit</p>
        <h2>{t.skillsSection.title}</h2>
        <p>{t.skillsSection.subtitle}</p>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => {
          const Icon = skill.icon;
          return (
            <article className="skill-card" key={skill.name}>
              <div className="skill-card-top">
                <Icon />
                <span>{skill.name}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
