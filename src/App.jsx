import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { About } from './components/About';
import { BackToTop } from './components/BackToTop';
import { CertificateModal } from './components/CertificateModal';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LanguagesInterests } from './components/LanguagesInterests';
import { Navbar } from './components/Navbar';
import { ResumeModal } from './components/ResumeModal';
import { Skills } from './components/Skills';
import { portfolioData } from './data/portfolioData';
import {
  getAllStoredAssets,
  removeStoredAsset,
  saveStoredAsset,
} from './utils/assetStorage';

const RESUME_ASSET_KEY = 'resume-pdf';
const THEME_STORAGE_KEY = 'sathvi-portfolio-theme';
const ALLOWED_CERT_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  } catch {
    return 'dark';
  }
}

export function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [resumeAsset, setResumeAsset] = useState(null);
  const [certificateAssets, setCertificateAssets] = useState({});
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [previewCertificate, setPreviewCertificate] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const objectUrlsRef = useRef(new Set());
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 3000);
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    document.documentElement.setAttribute('data-scroll-dir', 'down');

    const handleScrollDirection = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY + 2) {
        document.documentElement.setAttribute('data-scroll-dir', 'down');
        lastScrollY = currentY;
      } else if (currentY < lastScrollY - 2) {
        document.documentElement.setAttribute('data-scroll-dir', 'up');
        lastScrollY = currentY;
      }
    };

    window.addEventListener('scroll', handleScrollDirection, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollDirection);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#F5F1E8' : '#101820');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted browsing modes.
    }
  }, [theme]);

  const handleChangeTheme = useCallback(
    (nextTheme) => {
      if (nextTheme === theme) return;
      setTheme(nextTheme);
      showToast(`Switched to ${nextTheme === 'light' ? 'Light' : 'Dark'} mode`);
    },
    [showToast, theme]
  );

  const createTrackedUrl = useCallback((blob) => {
    const url = URL.createObjectURL(blob);
    objectUrlsRef.current.add(url);
    return url;
  }, []);

  const revokeTrackedUrl = useCallback((url) => {
    if (url && objectUrlsRef.current.has(url)) {
      URL.revokeObjectURL(url);
      objectUrlsRef.current.delete(url);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function hydrateAssets() {
      try {
        const records = await getAllStoredAssets();
        if (cancelled) return;

        const nextCerts = {};
        let nextResume = null;

        for (const record of records) {
          const url = createTrackedUrl(record.blob);
          const item = {
            fileName: record.fileName,
            size: record.size,
            mimeType: record.mimeType,
            url,
          };

          if (record.key === RESUME_ASSET_KEY) {
            nextResume = item;
          } else {
            nextCerts[record.key] = item;
          }
        }

        setResumeAsset(nextResume);
        setCertificateAssets(nextCerts);
      } catch {
        // IndexedDB may be disabled in strict private browsing modes.
      }
    }

    hydrateAssets();

    return () => {
      cancelled = true;
      for (const url of objectUrlsRef.current) {
        URL.revokeObjectURL(url);
      }
      objectUrlsRef.current.clear();
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [createTrackedUrl]);

  const handleUploadResume = async (file) => {
    try {
      const record = await saveStoredAsset(RESUME_ASSET_KEY, file);
      const nextUrl = createTrackedUrl(record.blob);
      setResumeAsset((prev) => {
        if (prev?.url) revokeTrackedUrl(prev.url);
        return {
          fileName: record.fileName,
          size: record.size,
          mimeType: record.mimeType,
          url: nextUrl,
        };
      });
      showToast('Resume PDF uploaded and ready to download');
    } catch {
      showToast('Could not save resume PDF locally');
    }
  };

  const handleRemoveResume = async () => {
    try {
      await removeStoredAsset(RESUME_ASSET_KEY);
      setResumeAsset((prev) => {
        if (prev?.url) revokeTrackedUrl(prev.url);
        return null;
      });
      showToast('Removed local resume PDF');
    } catch {
      showToast('Could not remove resume PDF');
    }
  };

  const handleDownloadResume = () => {
    const url = resumeAsset?.url || portfolioData.resume.staticPdfPath;
    if (!url) {
      setIsResumeModalOpen(true);
      return;
    }

    const link = document.createElement('a');
    link.href = url;
    link.download = resumeAsset?.fileName || portfolioData.resume.downloadFilename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast('Downloading resume PDF');
  };

  const handleUploadCertificate = async (certId, file) => {
    if (!ALLOWED_CERT_TYPES.has(file.type)) {
      showToast('Please upload a PNG, JPG, or WebP certificate image');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      showToast('Certificate image must be under 10 MB');
      return;
    }

    try {
      const record = await saveStoredAsset(certId, file);
      const nextUrl = createTrackedUrl(record.blob);
      setCertificateAssets((prev) => {
        const existing = prev[certId];
        if (existing?.url) revokeTrackedUrl(existing.url);
        return {
          ...prev,
          [certId]: {
            fileName: record.fileName,
            size: record.size,
            mimeType: record.mimeType,
            url: nextUrl,
          },
        };
      });
      showToast('Certificate image uploaded');
    } catch {
      showToast('Could not save certificate image');
    }
  };

  const handleRemoveCertificate = async (certId) => {
    try {
      await removeStoredAsset(certId);
      setCertificateAssets((prev) => {
        const existing = prev[certId];
        if (existing?.url) revokeTrackedUrl(existing.url);
        const next = { ...prev };
        delete next[certId];
        return next;
      });
      showToast('Removed uploaded certificate image');
    } catch {
      showToast('Could not remove certificate image');
    }
  };

  const hasResume = Boolean(resumeAsset?.url || portfolioData.resume.staticPdfPath);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onChangeTheme={handleChangeTheme}
        onOpenResume={() => setIsResumeModalOpen(true)}
      />

      <main id="main-content">
        <Hero
          hasResume={hasResume}
          onDownloadResume={handleDownloadResume}
          onOpenResume={() => setIsResumeModalOpen(true)}
        />

        <About
          hasResume={hasResume}
          resumeFileName={resumeAsset?.fileName || null}
          onDownloadResume={handleDownloadResume}
          onOpenResume={() => setIsResumeModalOpen(true)}
        />

        <Education />

        <Skills />

        <Certifications
          certificateAssets={certificateAssets}
          onUploadCertificate={handleUploadCertificate}
          onRemoveCertificate={handleRemoveCertificate}
          onPreviewCertificate={setPreviewCertificate}
        />

        <LanguagesInterests />

        <Contact onNotify={showToast} />
      </main>

      <Footer />

      <BackToTop />

      <ResumeModal
        isOpen={isResumeModalOpen}
        resumeAsset={resumeAsset}
        staticPdfPath={portfolioData.resume.staticPdfPath}
        onClose={() => setIsResumeModalOpen(false)}
        onUploadResume={handleUploadResume}
        onRemoveResume={handleRemoveResume}
        onDownloadResume={handleDownloadResume}
      />

      <CertificateModal
        certificate={previewCertificate}
        onClose={() => setPreviewCertificate(null)}
      />

      {toastMessage ? (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} color="var(--accent-text)" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      ) : null}
    </>
  );
}

export default App;
