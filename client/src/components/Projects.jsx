import { FiExternalLink, FiGithub } from 'react-icons/fi';
import Reveal from './Reveal.jsx';
import { projects } from '../data.js';
import { PROJECT_ICONS } from '../icons.js';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal className="section__head">
          <h2>Projects</h2>
          <p>Things I have built to learn how software really works. Each one has its code on GitHub.</p>
        </Reveal>

        <ul className="cards">
          {projects.map((project, index) => {
            const Icon = PROJECT_ICONS[project.icon];
            return (
              <Reveal as="li" key={project.title} delay={index * 100}>
                <article className="card">
                  <div className="card__icon" aria-hidden="true">
                    {Icon && <Icon />}
                  </div>
                  <h3>{project.title}</h3>
                  <p className="card__text">{project.description}</p>

                  <ul className="chips" aria-label="Technologies used">
                    {project.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>

                  <div className="card__links">
                    <a className="card__github" href={project.github} target="_blank" rel="noopener noreferrer">
                      <FiGithub aria-hidden="true" /> View on GitHub
                    </a>
                    {project.links.map((link) => (
                      <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                        {link.label} <FiExternalLink aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
