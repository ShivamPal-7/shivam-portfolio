import { FiBriefcase, FiBookOpen } from 'react-icons/fi';
import Reveal from './Reveal.jsx';
import { journey } from '../data.js';

const TYPE_ICONS = { work: FiBriefcase, education: FiBookOpen };
const TYPE_LABELS = { work: 'Experience', education: 'Education' };

export default function Journey() {
  return (
    <section id="journey" className="section">
      <div className="container">
        <Reveal className="section__head">
          <h2>Experience and education</h2>
          <p>Where I have worked and studied, newest first.</p>
        </Reveal>

        <ol className="timeline">
          {journey.map((item, index) => {
            const Icon = TYPE_ICONS[item.type];
            return (
              <Reveal as="li" key={item.title} delay={index * 100} className="timeline__item">
                <span className={`timeline__marker ${item.ongoing ? 'is-ongoing' : ''}`} aria-hidden="true">
                  <Icon />
                </span>
                <div className="timeline__body">
                  <p className="timeline__meta">
                    <span>{TYPE_LABELS[item.type]}</span>
                    <span>{item.when}</span>
                  </p>
                  <h3>{item.title}</h3>
                  <p className="timeline__place">{item.place}</p>
                  <p className="timeline__detail">{item.detail}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
