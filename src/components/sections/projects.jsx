import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "../../data/projects";
import { useLang } from "../../hooks/useLang";

export default function Projects() {
  const { t } = useLang();

  return (
    <section id="projects" className="section-shell stacked-section">
      <div className="section-heading">
        <p className="section-eyebrow">Work</p>
        <h2>{t.projectsSection.title}</h2>
        <p>{t.projectsSection.subtitle}</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.id}>
            <div className={`project-preview bg-gradient-to-br ${project.gradient}`}>
              <img
                className="project-preview-media"
                src={project.preview}
                alt={`${project.title} preview`}
              />
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{project.category}</strong>
            </div>
            <div className="project-body">
              <h3>{project.title}</h3>
              <div className="tag-row">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a href={project.liveDemo}
                target="_blank"
                rel="noreferrer">
                {t.liveDemo}
                <FiArrowUpRight />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
