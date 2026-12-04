import Reveal from './Reveal.jsx';
import { skills } from '../data.js';
import { FALLBACK_TECH_ICON, TECH_ICONS } from '../icons.js';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal className="section__head">
          <h2>Skills</h2>
          <p>The languages, frameworks and tools I use most.</p>
        </Reveal>

        <div className="skill-groups">
          {skills.map((group, index) => (
            <Reveal key={group.group} delay={index * 80} className="skill-group">
              <h3>{group.group}</h3>
              <ul className="tiles">
                {group.items.map((name) => {
                  const Icon = TECH_ICONS[name] || FALLBACK_TECH_ICON;
                  return (
                    <li key={name} className="tile">
                      <Icon className="tile__icon" aria-hidden="true" />
                      <span>{name}</span>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
