import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { ScrollWords } from './ScrollWords';

export function Contact({ onNotify }) {
  const { ref, isVisible } = useScrollReveal();
  const { contact } = portfolioData;
  const [copiedKey, setCopiedKey] = useState('');

  const handleCopy = async (key, text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onNotify(`${label} copied to clipboard`);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? '' : current));
      }, 1800);
    } catch {
      onNotify(`Could not copy ${label.toLowerCase()}`);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div ref={ref} className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">06 // Contact</span>
          <h2 id="contact-heading" className="section-title">
            <ScrollWords text="Get in Touch" staggerMs={50} />
          </h2>
          <p className="section-subtitle">
            <ScrollWords
              text="Open to academic collaborations, learning opportunities, and entry-level software development roles."
              staggerMs={20}
              baseDelayMs={80}
            />
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-card__top">
              <div className="contact-card__icon" aria-hidden="true">
                <Mail size={18} />
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy('email', contact.email, 'Email address')}
                aria-label="Copy email address"
              >
                {copiedKey === 'email' ? (
                  <Check size={13} aria-hidden="true" />
                ) : (
                  <Copy size={13} aria-hidden="true" />
                )}
                <span>{copiedKey === 'email' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <span className="contact-card__label">Email</span>
            <a href={`mailto:${contact.email}`} className="contact-card__value">
              {contact.email}
            </a>
          </div>

          {contact.privacy.showPhone ? (
            <div className="contact-card">
              <div className="contact-card__top">
                <div className="contact-card__icon" aria-hidden="true">
                  <Phone size={18} />
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy('phone', contact.phoneDisplay, 'Phone number')}
                  aria-label="Copy phone number"
                >
                  {copiedKey === 'phone' ? (
                    <Check size={13} aria-hidden="true" />
                  ) : (
                    <Copy size={13} aria-hidden="true" />
                  )}
                  <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <span className="contact-card__label">Phone</span>
              <a href={contact.phoneHref} className="contact-card__value">
                {contact.phoneDisplay}
              </a>
            </div>
          ) : null}

          {contact.privacy.showLocation ? (
            <div className="contact-card">
              <div className="contact-card__top">
                <div className="contact-card__icon" aria-hidden="true">
                  <MapPin size={18} />
                </div>
              </div>
              <span className="contact-card__label">Location</span>
              <p className="contact-card__value">{contact.location}</p>
            </div>
          ) : null}

          <div className="contact-card">
            <div className="contact-card__top">
              <div className="contact-card__icon" aria-hidden="true">
                <GitHubIcon size={18} />
              </div>
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="copy-btn"
                aria-label="Open GitHub profile in new tab"
              >
                <span>Visit</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
            <span className="contact-card__label">GitHub</span>
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card__value"
            >
              {contact.githubDisplay}
            </a>
          </div>

          <div className="contact-card">
            <div className="contact-card__top">
              <div className="contact-card__icon" aria-hidden="true">
                <LinkedInIcon size={18} />
              </div>
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="copy-btn"
                aria-label="Open LinkedIn profile in new tab"
              >
                <span>Visit</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
            <span className="contact-card__label">LinkedIn</span>
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card__value"
            >
              {contact.linkedinDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
