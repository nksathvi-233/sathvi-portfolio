import { useEffect, useRef, useState } from 'react';
import { Download, FileText, Trash2, Upload, X } from 'lucide-react';
import { formatFileSize } from '../utils/assetStorage';

export function ResumeModal({
  isOpen,
  resumeAsset,
  staticPdfPath,
  onClose,
  onUploadResume,
  onRemoveResume,
  onDownloadResume,
}) {
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return undefined;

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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeUrl = resumeAsset?.url || staticPdfPath;

  const validateAndUpload = async (file) => {
    setErrorMsg('');
    if (!file) return;
    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setErrorMsg('Please select a valid PDF file (.pdf).');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setErrorMsg('Please keep the resume PDF under 15 MB.');
      return;
    }
    await onUploadResume(file);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <h2 id="resume-modal-title" className="modal-title">
              Resume PDF Manager
            </h2>
            <p className="about-card__sub" style={{ marginTop: '4px' }}>
              Attach or download Sathvi N K&apos;s resume PDF.
            </p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close resume modal"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="visually-hidden"
          aria-label="Upload resume PDF file"
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = '';
            validateAndUpload(file);
          }}
        />

        <div
          className={`upload-dropzone${isDragOver ? ' is-dragover' : ''}`}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragOver(false);
            const droppedFile = event.dataTransfer.files?.[0];
            validateAndUpload(droppedFile);
          }}
        >
          <div className="cert-placeholder__icon" aria-hidden="true">
            <FileText size={20} />
          </div>

          {resumeAsset ? (
            <>
              <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                {resumeAsset.fileName}
              </p>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                {formatFileSize(resumeAsset.size)} • Saved locally in your browser
              </p>
            </>
          ) : staticPdfPath ? (
            <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
              Bundled resume PDF ready for download
            </p>
          ) : (
            <>
              <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                No resume PDF attached yet
              </p>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                Drag and drop a PDF file here, or click to select from your device.
              </p>
            </>
          )}

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
              marginTop: '6px',
              justifyContent: 'center',
            }}
          >
            {activeUrl ? (
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={onDownloadResume}
              >
                <Download size={14} aria-hidden="true" />
                <span>Download PDF</span>
              </button>
            ) : null}

            <button
              type="button"
              className={activeUrl ? 'btn btn--secondary btn--sm' : 'btn btn--primary btn--sm'}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={14} aria-hidden="true" />
              <span>{activeUrl ? 'Replace PDF' : 'Upload Resume PDF'}</span>
            </button>

            {resumeAsset ? (
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={onRemoveResume}
              >
                <Trash2 size={14} aria-hidden="true" />
                <span>Remove</span>
              </button>
            ) : null}
          </div>
        </div>

        {errorMsg ? <p className="modal-error">{errorMsg}</p> : null}

        {activeUrl ? (
          <iframe
            src={activeUrl}
            title="Resume PDF preview"
            className="pdf-frame"
          />
        ) : null}

        <p className="modal-notice">
          <strong>For public hosting:</strong> Files uploaded here persist in this browser via
          IndexedDB for instant testing and preview. To serve a downloadable resume to all
          visitors on GitHub Pages or Vercel, place your file in{' '}
          <code>public/resume/Sathvi_NK_Resume.pdf</code> and set{' '}
          <code>resume.staticPdfPath</code> in <code>src/data/portfolioData.js</code>.
        </p>
      </div>
    </div>
  );
}
