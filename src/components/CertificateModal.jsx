import { useEffect } from 'react';
import { X } from 'lucide-react';

export function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-panel modal-panel--wide">
        <div className="modal-header">
          <div>
            <p className="cert-card__issuer">{certificate.issuer}</p>
            <h2 id="cert-modal-title" className="modal-title" style={{ marginTop: '4px' }}>
              {certificate.title}
            </h2>
            <p className="about-card__sub" style={{ marginTop: '4px' }}>
              {certificate.date}
            </p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close certificate preview"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="lightbox-img-wrap">
          <img
            src={certificate.imageUrl}
            alt={certificate.title}
            className="lightbox-img"
          />
        </div>
      </div>
    </div>
  );
}
