import { Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ScrollWords } from './ScrollWords';

export function Education() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div ref={ref} className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">02 // Education</span>
          <h2 id="education-heading" className="section-title">
            <ScrollWords text="Academic Timeline" staggerMs={50} />
          </h2>
          <p className="section-subtitle">
            <ScrollWords
              text="Formal engineering and secondary academic progression."
              staggerMs={26}
              baseDelayMs={80}
            />
          </p>
        </div>

        <ol className="timeline">
          {portfolioData.education.map((entry) => (
            <li key={entry.id} className="timeline-item">
              <span
                className={`timeline-node${entry.current ? ' timeline-node--current' : ''}`}
                aria-hidden="true"
              >
                <span className="timeline-node__dot" />
              </span>

              <article className="timeline-card">
                <div className="timeline-card__top">
                  <h3 className="timeline-card__degree">
                    <ScrollWords text={entry.degree} staggerMs={30} />
                  </h3>
                  {entry.current ? (
                    <span className="timeline-card__badge">Current</span>
                  ) : null}
                </div>

                <p className="timeline-card__institution">{entry.institution}</p>

                <p className="timeline-card__meta">
                  <Calendar size={14} aria-hidden="true" />
                  <span>{entry.periodAndLocation}</span>
                </p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
