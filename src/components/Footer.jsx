import { Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './Icons';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { profile, contact } = portfolioData;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__inner">
          <div>
            <p className="footer__brand">{profile.brandName}</p>
            <p className="footer__role">{profile.subtitle}</p>
          </div>

          <div className="footer__links">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__icon-link"
              aria-label="Sathvi N K GitHub profile"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__icon-link"
              aria-label="Sathvi N K LinkedIn profile"
            >
              <LinkedInIcon size={16} />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="footer__icon-link"
              aria-label={`Email ${profile.fullName}`}
            >
              <Mail size={16} aria-hidden="true" />
              <span>{contact.email}</span>
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            &copy; {currentYear} {profile.fullName}. All rights reserved.
          </p>
          <p>{profile.institutionShort}</p>
        </div>
      </div>
    </footer>
  );
}
