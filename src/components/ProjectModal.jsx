import React, { useEffect } from 'react';
import { X, ExternalLink, Github, CheckSquare } from 'lucide-react';
import { retroSound } from '../utils/soundEffects';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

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
  }, [project, onClose]);

  if (!project) return null;

  const handleClose = (e) => {
    e?.stopPropagation();
    retroSound.playWindowClose();
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div className="retro-window modal-window" onClick={(e) => e.stopPropagation()}>
        {/* Retro Header Bar */}
        <div className="retro-window-header">
          <div className="retro-window-dots">
            <span className="retro-dot dot-red"></span>
            <span className="retro-dot dot-yellow"></span>
            <span className="retro-dot dot-green"></span>
          </div>
          <span className="retro-window-title">CASE_STUDY://{project.id}.EXE</span>
          <button className="retro-modal-close" onClick={handleClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          <div className="modal-title-row">
            <div className="modal-badges">
              <span className="retro-badge modal-category">{project.category}</span>
              {project.badge && (
                <span className="retro-badge modal-badge-secondary">{project.badge}</span>
              )}
            </div>
            <h3 id="project-modal-title" className="modal-title">{project.title.toUpperCase()}</h3>
          </div>

          <h4 className="modal-section-title">PROJECT OVERVIEW</h4>
          <p className="modal-description">{project.longDescription || project.description}</p>

          {/* Key Highlights */}
          {project.highlights && (
            <div className="modal-highlights">
              <h4 className="modal-section-title">KEY HIGHLIGHTS</h4>
              <ul className="highlights-list">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="highlight-item">
                    <CheckSquare size={16} className="highlight-icon" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack Tags */}
          <div className="modal-tech-stack">
            <h4 className="modal-section-title">TECHNOLOGIES USED</h4>
            <div className="tech-tags">
              {project.tags.map((tag, idx) => (
                <span key={idx} className="retro-badge">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="modal-footer">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="retro-btn retro-btn-yellow btn-sm">
              <span>LIVE DEMO</span>
              <ExternalLink size={14} />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="retro-btn retro-btn-dark btn-sm">
              <Github size={14} />
              <span>SOURCE CODE</span>
            </a>
          )}
        </div>
      </div>

      <style>{`
        .modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: rgba(24, 24, 27, 0.85);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          animation: fadeIn 0.15s ease-out;
        }

        .modal-window {
          width: 100%;
          max-width: 720px;
          max-height: 90vh;
          overflow-y: auto;
          background: var(--bg-card);
        }

        .retro-modal-close {
          width: 26px;
          height: 26px;
          border-radius: 4px;
          background: var(--accent-magenta);
          border: 1.5px solid var(--border-color);
          color: #E8E4D4;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
        }

        .modal-body {
          padding: 1.75rem;
        }

        .modal-title-row {
          margin-bottom: 1.5rem;
        }

        .modal-badges {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-bottom: 0.65rem;
        }

        .modal-category {
          background: var(--accent-yellow);
          color: #171717;
        }

        .modal-badge-secondary {
          background: var(--accent-magenta);
          color: #E8E4D4;
        }

        .modal-title {
          font-size: 1.6rem;
          font-weight: 800;
        }

        .modal-section-title {
          font-family: var(--font-heading);
          font-size: 1rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
          text-transform: uppercase;
        }

        .modal-description {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }

        .modal-highlights {
          margin-bottom: 1.5rem;
        }

        .highlights-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .highlight-item {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.95rem;
          color: var(--text-secondary);
        }

        .highlight-icon {
          color: var(--text-primary);
        }

        .modal-tech-stack {
          margin-bottom: 1.5rem;
        }

        .tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .modal-footer {
          display: flex;
          gap: 1rem;
          padding: 1.25rem 1.75rem;
          background: var(--bg-card-secondary);
          border-top: var(--border-width) solid var(--border-color);
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
