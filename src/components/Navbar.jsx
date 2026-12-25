import { useEffect, useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Navbar({ theme, onChangeTheme, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = portfolioData.navigation.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const toggleTheme = () => {
    onChangeTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="site-header">
      <div className="container navbar">
        <a href="#home" className="brand-logo" aria-label="Sathvi N K - Home">
          <span className="brand-logo__mark" aria-hidden="true">
            {portfolioData.profile.initials}
          </span>
          <span>{portfolioData.profile.brandName}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {portfolioData.navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link${activeSection === item.id ? ' is-active' : ''}`}
              aria-current={activeSection === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="theme-switch" role="group" aria-label="Theme setting">
            <button
              type="button"
              className={`theme-switch__btn${theme === 'light' ? ' is-active' : ''}`}
              onClick={() => onChangeTheme('light')}
              aria-pressed={theme === 'light'}
              aria-label="Light mode"
              title="Light mode"
            >
              <Sun size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`theme-switch__btn${theme === 'dark' ? ' is-active' : ''}`}
              onClick={() => onChangeTheme('dark')}
              aria-pressed={theme === 'dark'}
              aria-label="Dark mode"
              title="Dark mode"
            >
              <Moon size={14} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            className="btn btn--ghost btn--sm nav-resume-btn"
            onClick={onOpenResume}
          >
            <FileText size={15} aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            className="mobile-theme-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setMobileOpen(false);
            }
          }}
        >
          <div className="mobile-drawer__panel">
            {portfolioData.navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-nav-link${activeSection === item.id ? ' is-active' : ''}`}
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}

            <div className="mobile-drawer__footer">
              <div className="mobile-theme-setting">
                <span className="mobile-theme-setting__label">Appearance</span>
                <div className="theme-switch theme-switch--labeled" role="group" aria-label="Theme setting">
                  <button
                    type="button"
                    className={`theme-switch__btn${theme === 'light' ? ' is-active' : ''}`}
                    onClick={() => onChangeTheme('light')}
                    aria-pressed={theme === 'light'}
                  >
                    <Sun size={14} aria-hidden="true" />
                    <span>Light</span>
                  </button>
                  <button
                    type="button"
                    className={`theme-switch__btn${theme === 'dark' ? ' is-active' : ''}`}
                    onClick={() => onChangeTheme('dark')}
                    aria-pressed={theme === 'dark'}
                  >
                    <Moon size={14} aria-hidden="true" />
                    <span>Dark</span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
              >
                <FileText size={16} aria-hidden="true" />
                <span>Resume PDF</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
