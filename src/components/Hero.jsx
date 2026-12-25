import { ArrowRight, Download, Upload } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { ScrollWords } from './ScrollWords';

export function Hero({ hasResume, onDownloadResume, onOpenResume }) {
  const { profile } = portfolioData;

  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="container hero__layout">
        <div>
          <div className="hero__identity">
            <div className="avatar-monogram" aria-hidden="true">
              {profile.initials}
            </div>
            <div className="hero__badge">
              <span className="hero__badge-title">{profile.institutionShort}</span>
              <span className="hero__badge-meta">{profile.degreeShort}</span>
            </div>
          </div>

          <h1 id="hero-heading" className="hero__title">
            <ScrollWords text={profile.greetingHeading} staggerMs={55} immediate />
          </h1>

          <p className="hero__subtitle">
            <ScrollWords
              text={profile.subtitle}
              staggerMs={35}
              baseDelayMs={150}
              immediate
            />
          </p>

          <p className="hero__description">
            <ScrollWords
              text={profile.heroIntroduction}
              staggerMs={14}
              baseDelayMs={240}
              immediate
            />
          </p>

          <div className="hero__cta-row">
            <a href="#about" className="btn btn--primary">
              <span>Explore My Portfolio</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              <GitHubIcon size={17} />
              <span>View My GitHub</span>
            </a>
          </div>

          <div className="hero__resume-bar">
            <button
              type="button"
              className="hero__resume-link"
              onClick={hasResume ? onDownloadResume : onOpenResume}
            >
              <Download size={15} aria-hidden="true" />
              <span>{hasResume ? 'Download Resume (PDF)' : 'Download Resume'}</span>
            </button>
            <span aria-hidden="true">•</span>
            <button
              type="button"
              className="hero__resume-link"
              onClick={onOpenResume}
            >
              <Upload size={15} aria-hidden="true" />
              <span>{hasResume ? 'Manage Resume PDF' : 'Attach Resume PDF'}</span>
            </button>
            <span aria-hidden="true">•</span>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__resume-link"
            >
              <LinkedInIcon size={15} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <aside className="hero-portrait-wrap" aria-label="Portrait of Sathvi N K">
          <figure className="hero-portrait-card">
            <div className="hero-portrait-card__frame">
              <img
                src={profile.avatarUrl}
                alt={`${profile.fullName} — ${profile.subtitle}`}
                className="hero-portrait-card__img"
                loading="eager"
                decoding="async"
              />
            </div>
            <figcaption className="hero-portrait-card__caption">
              <span className="hero-portrait-card__status">
                <span className="status-dot" aria-hidden="true" />
                <span>{profile.fullName}</span>
              </span>
              <span className="hero-portrait-card__meta">2025 – Present</span>
            </figcaption>
          </figure>
        </aside>
      </div>
    </section>
  );
}
