import { useRef } from 'react';
import { Award, Calendar, Eye, Trash2, Upload } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ScrollWords } from './ScrollWords';

export function Certifications({
  certificateAssets,
  onUploadCertificate,
  onRemoveCertificate,
  onPreviewCertificate,
}) {
  const { ref, isVisible } = useScrollReveal();
  const inputRefs = useRef({});

  const handleFileChange = (certId, event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (file) {
      onUploadCertificate(certId, file);
    }
  };

  return (
    <section
      id="certifications"
      className="section"
      aria-labelledby="certifications-heading"
    >
      <div ref={ref} className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">04 // Certifications</span>
          <h2 id="certifications-heading" className="section-title">
            <ScrollWords text="Certifications & Learning Milestones" staggerMs={45} />
          </h2>
          <p className="section-subtitle">
            <ScrollWords
              text="Verified Microsoft learning credentials completed on December 26, 2025. Click any certificate to inspect full size, or upload an updated image if needed."
              staggerMs={16}
              baseDelayMs={80}
            />
          </p>
        </div>

        <div className="cert-grid">
          {portfolioData.certifications.map((cert) => {
            const stored = certificateAssets[cert.id];
            const imageUrl = stored?.url || cert.staticImagePath;
            const isUploadedLocally = Boolean(stored?.url);

            return (
              <article key={cert.id} className="cert-card">
                <div
                  className={`cert-preview${imageUrl ? ' cert-preview--filled' : ''}`}
                >
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={`${cert.title} certificate preview`}
                      className="cert-preview__img"
                      onClick={() =>
                        onPreviewCertificate({
                          title: cert.title,
                          issuer: cert.issuer,
                          date: cert.date,
                          imageUrl,
                        })
                      }
                    />
                  ) : (
                    <div className="cert-placeholder">
                      <div className="cert-placeholder__icon" aria-hidden="true">
                        <Award size={20} />
                      </div>
                      <span className="cert-placeholder__text">
                        Certificate image placeholder
                      </span>
                    </div>
                  )}
                </div>

                <div className="cert-card__body">
                  <span className="cert-card__issuer">{cert.issuer}</span>
                  <h3 className="cert-card__title">
                    <ScrollWords text={cert.title} staggerMs={26} />
                  </h3>
                  <p className="cert-card__date">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{cert.date}</span>
                  </p>
                </div>

                <div className="cert-card__actions">
                  <input
                    ref={(el) => {
                      inputRefs.current[cert.id] = el;
                    }}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="visually-hidden"
                    aria-label={`Upload certificate image for ${cert.title}`}
                    onChange={(event) => handleFileChange(cert.id, event)}
                  />

                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={() => inputRefs.current[cert.id]?.click()}
                  >
                    <Upload size={14} aria-hidden="true" />
                    <span>{imageUrl ? 'Replace' : 'Upload Certificate'}</span>
                  </button>

                  {imageUrl ? (
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm"
                      onClick={() =>
                        onPreviewCertificate({
                          title: cert.title,
                          issuer: cert.issuer,
                          date: cert.date,
                          imageUrl,
                        })
                      }
                    >
                      <Eye size={14} aria-hidden="true" />
                      <span>Preview</span>
                    </button>
                  ) : null}

                  {isUploadedLocally ? (
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm"
                      aria-label={`Remove uploaded image for ${cert.title}`}
                      onClick={() => onRemoveCertificate(cert.id)}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
