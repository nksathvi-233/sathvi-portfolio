import { Download, FileText, Upload } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ScrollWords } from './ScrollWords';

export function About({ hasResume, resumeFileName, onDownloadResume, onOpenResume }) {
  const { ref, isVisible } = useScrollReveal();
  const { about, profile } = portfolioData;

  return (
    <section id="about" className="section section--alt" aria-labelledby="about-heading">
      <div ref={ref} className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">01 // About</span>
          <h2 id="about-heading" className="section-title">
            <ScrollWords text={about.heading} staggerMs={50} />
          </h2>
          <p className="section-subtitle">
            <ScrollWords text={about.tagline} staggerMs={26} baseDelayMs={80} />
          </p>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>
                <ScrollWords
                  text={paragraph}
                  staggerMs={14}
                  baseDelayMs={90 + index * 80}
                />
              </p>
            ))}
          </div>

          <aside className="about-card" aria-label="Profile snapshot and resume">
            <div className="about-card__header">
              {profile.avatarUrl ? (
                <div className="about-card__avatar">
                  <img
                    src={profile.avatarUrl}
                    alt={profile.fullName}
                    className="about-card__avatar-img"
                    decoding="async"
                  />
                </div>
              ) : (
                <div className="skill-group__icon" aria-hidden="true">
                  <FileText size={17} />
                </div>
              )}
              <div>
                <h3 className="about-card__title">Profile Snapshot</h3>
                <p className="about-card__sub">Academic &amp; Career Focus</p>
              </div>
            </div>

            <div className="profile-facts">
              {about.highlights.map((item) => (
                <div key={item.label} className="profile-fact">
                  <span className="profile-fact__label">{item.label}</span>
                  <span className="profile-fact__value">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="about-card__actions">
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={hasResume ? onDownloadResume : onOpenResume}
              >
                <Download size={15} aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={onOpenResume}
              >
                <Upload size={15} aria-hidden="true" />
                <span>{resumeFileName ? 'Replace PDF' : 'Upload PDF'}</span>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
