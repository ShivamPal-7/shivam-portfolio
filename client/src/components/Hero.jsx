import { FiArrowDown, FiGithub, FiLinkedin, FiMapPin } from 'react-icons/fi';
import SortingBars from './SortingBars.jsx';
import { profile } from '../data.js';

// `--d` sets the delay of each element in the page-load sequence.
const delay = (ms) => ({ '--d': `${ms}ms` });

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="pill rise" style={delay(0)}>
            <span className="pill__dot" aria-hidden="true" />
            Open to internships
          </p>

          <h1 className="rise" style={delay(90)}>
            {profile.name}
          </h1>
          <p className="hero__role rise" style={delay(180)}>
            {profile.role}
          </p>
          <p className="hero__intro rise" style={delay(270)}>
            {profile.intro}
          </p>

          <div className="hero__actions rise" style={delay(360)}>
            <a className="btn btn--primary" href="#projects">
              View projects <FiArrowDown aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href="#contact">
              Get in touch
            </a>
          </div>

          <ul className="hero__meta rise" style={delay(450)}>
            <li>
              <FiMapPin aria-hidden="true" /> {profile.location}
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <FiGithub aria-hidden="true" /> GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                <FiLinkedin aria-hidden="true" /> LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <div className="hero__visual rise" style={delay(300)}>
          <SortingBars />
        </div>
      </div>
    </section>
  );
}
