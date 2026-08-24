import { Arrow } from "./Arrow";
const projects = [
  {
    number: "01",
    title: "FinTrack",
    type: "Finance dashboard",
    description:
      "A focused workspace for making everyday financial decisions feel simple.",
    tags: ["React", "Node.js", "MongoDB"],
    tone: "violet",
  },
  {
    number: "02",
    title: "Wanderly",
    type: "Travel planner",
    description:
      "A full-stack trip-planning experience built around the joy of discovery.",
    tags: ["MERN", "Maps API", "JWT"],
    tone: "coral",
  },
  {
    number: "03",
    title: "Pulse",
    type: "Wellness app",
    description:
      "A small daily ritual for checking in, reflecting, and building better habits.",
    tags: ["React", "Express", "REST API"],
    tone: "mint",
  },
];
export function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="section-label">03 / SELECTED WORK</div>
        <div className="project-intro">
          <h2>
            A few things I have
            <br />
            <em>brought to life.</em>
          </h2>
          <a className="text-link" href="#contact">
            Start a Project <Arrow diagonal />
          </a>
        </div>
      </div>
      <div className="project-grid container">
        {projects.map((project) => (
          <article
            className={`project-card ${project.tone}`}
            key={project.title}
          >
            <div className="project-visual">
              <span>{project.number}</span>
              <div className="visual-shape"></div>
              <div className="visual-ui">
                <b></b>
                <i></i>
                <i></i>
                <i></i>
              </div>
            </div>
            <div className="project-meta">
              <div>
                <p>{project.type}</p>
                <h3>{project.title}</h3>
              </div>
              <a href="#contact" aria-label={`Discuss ${project.title}`}>
                <Arrow diagonal />
              </a>
            </div>
            <p className="project-description">{project.description}</p>
            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
