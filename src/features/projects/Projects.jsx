import { SECTION } from '../../config/sections'
import projects from '../../data/projects'
import './Projects.css'

function Projects() {
  return (
    <section id={SECTION.projects} className="section">
      <h2>Featured Projects</h2>
      <p className="section-caption">Repositories / selected work</p>
      <p className="section-intro">
        A selection of personal projects demonstrating backend, frontend and integration skills.
      </p>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-image">{project.title.charAt(0)}</div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
              </div>
              <div className="project-links">
                <button type="button">Code</button>
                <button type="button">Demo</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
