import { Globe, Music } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ShuttlecockIcon } from './Icons';
import { ScrollWords } from './ScrollWords';

export function LanguagesInterests() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="languages-interests"
      className="section section--alt"
      aria-labelledby="languages-interests-heading"
    >
      <div ref={ref} className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">05 // Languages &amp; Interests</span>
          <h2 id="languages-interests-heading" className="section-title">
            <ScrollWords text="Communication & Personal Interests" staggerMs={45} />
          </h2>
        </div>

        <div className="dual-grid">
          <section className="subsection-panel" aria-labelledby="languages-heading">
            <h3 id="languages-heading" className="subsection-panel__title">
              <ScrollWords text="Languages" staggerMs={45} />
            </h3>
            <p className="subsection-panel__desc">
              <ScrollWords
                text="Languages spoken for academic and collaborative communication."
                staggerMs={20}
                baseDelayMs={70}
              />
            </p>

            <div className="language-cards">
              {portfolioData.languages.map((lang) => (
                <div key={lang.name} className="language-card">
                  <span className="language-card__code" aria-hidden="true">
                    {lang.scriptTag}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Globe size={15} color="var(--accent-text)" aria-hidden="true" />
                    <span className="language-card__name">{lang.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="subsection-panel" aria-labelledby="interests-heading">
            <h3 id="interests-heading" className="subsection-panel__title">
              <ScrollWords text="Interests" staggerMs={45} />
            </h3>
            <p className="subsection-panel__desc">
              <ScrollWords
                text="Activities that foster focus, creativity, and balance outside coursework."
                staggerMs={20}
                baseDelayMs={70}
              />
            </p>

            <div className="interest-cards">
              {portfolioData.interests.map((interest) => (
                <div key={interest.id} className="interest-card">
                  <div className="interest-card__icon" aria-hidden="true">
                    {interest.id === 'music' ? (
                      <Music size={18} />
                    ) : (
                      <ShuttlecockIcon size={18} />
                    )}
                  </div>
                  <div>
                    <h4 className="interest-card__name">{interest.name}</h4>
                    <p className="interest-card__desc">{interest.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
