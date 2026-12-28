import React, { useEffect } from 'react';
import { X, Briefcase, GraduationCap, Download, ExternalLink, Mail } from 'lucide-react';
import { retroSound } from '../utils/soundEffects';

export default function DocumentModal({ isOpen, onClose, documents = [], email }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        retroSound.playWindowClose();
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

  const handleClose = (e) => {
    e?.stopPropagation();
    retroSound.playWindowClose();
    onClose();
  };

  return (
    <div
      className="doc-modal-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-modal-heading"
    >
      <div className="retro-window doc-modal-window" onClick={(e) => e.stopPropagation()}>
        {/* Retro Window Header */}
        <div className="retro-window-header doc-modal-header">
          <div className="retro-window-dots">
            <span className="retro-dot dot-red"></span>
            <span className="retro-dot dot-yellow"></span>
            <span className="retro-dot dot-green"></span>
          </div>
          <span className="retro-window-title">SELECT_DOCUMENT.EXE</span>
          <button
            type="button"
            className="doc-modal-close"
            onClick={handleClose}
            aria-label="Close document selector"
            title="Close"
          >
            <X size={18} strokeWidth={3} />
          </button>
        </div>

        {/* Body */}
        <div className="doc-modal-body">
          <div className="doc-modal-intro">
            <h3 id="doc-modal-heading" className="doc-modal-heading">
              CHOOSE A <span className="gradient-text">DOCUMENT</span>
            </h3>
            <p className="doc-modal-subtitle">
              Pick the version tailored to what you're reviewing — industry hiring or graduate studies &amp; research.
            </p>
          </div>

          <div className="doc-cards-grid">
            {documents.map((doc) => {
              const isCV = doc.id === 'cv';
              const Icon = isCV ? GraduationCap : Briefcase;
              const isAvailable = Boolean(doc.url);
              const mailtoHref = email
                ? `mailto:${email}?subject=${encodeURIComponent(`Request for ${doc.title} — Tahaa Mushtaq`)}`
                : '#contact';

              return (
                <div
                  key={doc.id}
                  className={`doc-option-card ${isCV ? 'doc-card-cv' : 'doc-card-resume'}`}
                >
                  <div className="doc-card-top">
                    <div className="doc-icon-box">
                      <Icon size={22} />
                    </div>
                    <span className={`retro-badge doc-status-badge ${isAvailable ? 'status-ready' : 'status-request'}`}>
                      {isAvailable ? 'PDF READY' : 'ON REQUEST'}
                    </span>
                  </div>

                  <div className="doc-card-tag">{doc.subtitle}</div>
                  <h4 className="doc-card-title">{doc.title}</h4>
                  <p className="doc-card-desc">{doc.description}</p>

                  <div className="doc-card-meta">
                    <span className="doc-filename">{doc.fileName}</span>
                  </div>

                  <div className="doc-card-actions">
                    {isAvailable ? (
                      <>
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noreferrer"
                          className="retro-btn retro-btn-light doc-action-btn"
                          onClick={() => retroSound.playClick()}
                          onMouseEnter={() => retroSound.playHover()}
                        >
                          <ExternalLink size={14} />
                          <span>PREVIEW</span>
                        </a>
                        <a
                          href={doc.url}
                          download={doc.fileName}
                          className={`retro-btn ${isCV ? 'retro-btn-cyan' : 'retro-btn-yellow'} doc-action-btn`}
                          onClick={() => retroSound.playClick()}
                          onMouseEnter={() => retroSound.playHover()}
                        >
                          <Download size={14} />
                          <span>DOWNLOAD</span>
                        </a>
                      </>
                    ) : (
                      <a
                        href={mailtoHref}
                        className={`retro-btn ${isCV ? 'retro-btn-cyan' : 'retro-btn-yellow'} doc-action-btn doc-action-full`}
                        onClick={() => retroSound.playClick()}
                        onMouseEnter={() => retroSound.playHover()}
                      >
                        <Mail size={14} />
                        <span>REQUEST {doc.id === 'cv' ? 'CV' : 'RESUME'}</span>
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="doc-modal-footer">
          <span className="doc-footer-note">
            Need a tailored version? Reach out via the{' '}
            <a
              href="#contact"
              className="doc-footer-link"
              onClick={() => {
                retroSound.playClick();
                onClose();
              }}
            >
              Contact section
            </a>
            .
          </span>
          <button
            type="button"
            className="retro-btn retro-btn-dark doc-footer-close-btn"
            onClick={handleClose}
          >
            <X size={14} />
            <span>CLOSE</span>
          </button>
        </div>
      </div>

      <style>{`
        .doc-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: rgba(24, 24, 27, 0.85);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          animation: docModalFadeIn 0.15s ease-out;
        }

        .doc-modal-window {
          width: 100%;
          max-width: 780px;
          max-height: 90vh;
          overflow-y: auto;
          background: var(--bg-card);
        }

        .doc-modal-window:hover {
          transform: none;
          box-shadow: 5px 5px 0px var(--border-color);
        }

        .doc-modal-header {
          position: sticky;
          top: 0;
          z-index: 5;
        }

        .doc-modal-close {
          width: 32px;
          height: 32px;
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: var(--accent-magenta);
          color: #E8E4D4;
          border: 2px solid var(--border-color);
          box-shadow: 2px 2px 0px #000000;
          cursor: pointer;
          transition: transform var(--transition-fast), box-shadow var(--transition-fast);
        }

        .doc-modal-close:hover {
          transform: translate(-1px, -1px);
          box-shadow: 3px 3px 0px #000000;
        }

        .doc-modal-close:active {
          transform: translate(1px, 1px);
          box-shadow: 1px 1px 0px #000000;
        }

        .doc-modal-body {
          padding: 1.75rem;
        }

        .doc-modal-intro {
          text-align: center;
          margin-bottom: 1.75rem;
        }

        .doc-modal-heading {
          font-size: 1.5rem;
          font-weight: 800;
          margin-bottom: 0.6rem;
          text-transform: uppercase;
        }

        .doc-modal-subtitle {
          font-size: 0.96rem;
          color: var(--text-secondary);
          max-width: 540px;
          margin: 0 auto;
          line-height: 1.55;
        }

        .doc-cards-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
        }

        .doc-option-card {
          display: flex;
          flex-direction: column;
          padding: 1.35rem;
          background: var(--bg-secondary);
          border: var(--border-width) solid var(--border-color);
          box-shadow: 4px 4px 0px var(--border-color);
          transition: transform var(--transition-fast), box-shadow var(--transition-fast);
        }

        .doc-option-card:hover {
          transform: translate(-2px, -2px);
          box-shadow: 6px 6px 0px var(--border-color);
        }

        .doc-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .doc-icon-box {
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          color: #171717;
        }

        .doc-card-resume .doc-icon-box {
          background: var(--accent-yellow);
        }

        .doc-card-cv .doc-icon-box {
          background: var(--accent-cyan);
        }

        .doc-status-badge {
          font-size: 0.52rem;
          padding: 0.2rem 0.5rem;
        }

        .doc-status-badge.status-ready {
          background: var(--accent-cyan);
          color: #171717;
        }

        .doc-status-badge.status-request {
          background: var(--bg-card);
          color: var(--text-secondary);
        }

        .doc-card-tag {
          font-family: var(--font-pixel);
          font-size: 0.54rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--accent-magenta);
          letter-spacing: 0.03em;
          margin-bottom: 0.45rem;
        }

        .doc-card-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
          text-transform: uppercase;
        }

        .doc-card-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.55;
          margin-bottom: 1rem;
          flex-grow: 1;
        }

        .doc-card-meta {
          padding: 0.45rem 0.65rem;
          background: var(--bg-card);
          border: 1.5px dashed var(--border-color);
          margin-bottom: 1rem;
        }

        .doc-filename {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--text-muted);
          word-break: break-all;
        }

        .doc-card-actions {
          display: flex;
          gap: 0.65rem;
          flex-wrap: wrap;
        }

        .doc-action-btn {
          flex: 1;
          padding: 0.55rem 0.75rem;
          font-size: 0.58rem;
          gap: 0.4rem;
        }

        .doc-action-full {
          width: 100%;
        }

        .doc-modal-footer {
          padding: 1rem 1.75rem;
          background: var(--bg-card-secondary);
          border-top: var(--border-width) solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .doc-footer-close-btn {
          padding: 0.48rem 0.9rem;
          font-size: 0.56rem;
          gap: 0.35rem;
          flex-shrink: 0;
        }

        .doc-footer-note {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .doc-footer-link {
          color: var(--text-primary);
          font-weight: 800;
          text-decoration: underline;
        }

        .doc-footer-link:hover {
          color: var(--accent-magenta);
        }

        @keyframes docModalFadeIn {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }

        @media (max-width: 680px) {
          .doc-modal-backdrop {
            padding: 0.85rem;
          }
          .doc-modal-close {
            width: 38px;
            height: 38px;
          }
          .doc-cards-grid {
            grid-template-columns: 1fr;
          }
          .doc-modal-body {
            padding: 1.25rem;
          }
          .doc-modal-footer {
            padding: 0.9rem 1.25rem;
            flex-direction: column;
            align-items: stretch;
            text-align: center;
          }
          .doc-footer-close-btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
