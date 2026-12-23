import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Github, RotateCcw } from 'lucide-react';
import ProjectModal from './ProjectModal';
import { retroSound } from '../utils/soundEffects';

export default function Projects({ projects }) {
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [minimizedIds, setMinimizedIds] = useState(new Set());
  const [closedIds, setClosedIds] = useState(new Set());

  const visibleProjects = projects.filter(p => !closedIds.has(p.id));

  const openProject = (project) => {
    retroSound.playWindowMaximize();
    setActiveModalProject(project);
  };

  const toggleMinimize = (id) => {
    setMinimizedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        retroSound.playClick();
      } else {
        next.add(id);
        retroSound.playWindowMinimize();
      }
      return next;
    });
  };

  const closeProject = (id) => {
    retroSound.playWindowClose();
    setClosedIds(prev => new Set(prev).add(id));
  };

  const restoreAllProjects = () => {
    retroSound.playWindowMaximize();
    setClosedIds(new Set());
    setMinimizedIds(new Set());
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <FolderGit2 size={14} />
            <span>03. CASE STUDIES</span>
          </div>
          <h2 className="section-title">
            FEATURED <span className="gradient-text">PROJECTS</span>
          </h2>
          <p className="section-subtitle">
            Selected AI, NLP, and data-driven tools built to turn complex information into structured insights. Use the window control buttons to close, collapse, or maximize each case study.
          </p>
        </div>

        {/* Restore Bar if any windows are closed */}
        {closedIds.size > 0 && (
          <div className="restore-windows-bar retro-window">
            <div className="restore-info">
              <span className="status-dot-warning"></span>
              <span>{closedIds.size} WINDOW(S) CLOSED</span>
            </div>
            <button
              className="retro-btn retro-btn-yellow btn-xs"
              onClick={restoreAllProjects}
              onMouseEnter={() => retroSound.playHover()}
            >
              <RotateCcw size={12} />
              <span>RESTORE ALL CLOSED WINDOWS</span>
            </button>
          </div>
        )}

        {/* Projects Grid */}
        <div className="projects-grid grid-2">
          {visibleProjects.map((project) => {
            const isMinimized = minimizedIds.has(project.id);

            return (
              <div
                key={project.id}
                className={`retro-window project-window ${project.featured ? 'project-window-featured' : ''} ${isMinimized ? 'project-window-minimized' : ''}`}
              >
                {/* Retro Window Border Header with Interactive Window Control Buttons */}
                <div className="retro-window-header">
                  <div className="retro-window-controls">
                    <button
                      className="retro-control-btn btn-close"
                      onClick={(e) => {
                        e.stopPropagation();
                        closeProject(project.id);
                      }}
                      title="Close Window (Removes project card)"
                      aria-label="Close Window"
                    >
                      ×
                    </button>
                    <button
                      className="retro-control-btn btn-maximize"
                      onClick={(e) => {
                        e.stopPropagation();
                        openProject(project);
                      }}
                      title="Maximize Window (Opens full Case Study)"
                      aria-label="Maximize Window"
                    >
                      □
                    </button>
                    <button
                      className="retro-control-btn btn-minimize"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMinimize(project.id);
                      }}
                      title={isMinimized ? "Expand Card" : "Minimize Card (Collapses to title bar)"}
                      aria-label="Minimize Window"
                    >
                      −
                    </button>
                  </div>

                  <span className="retro-window-title">
                    APP://{project.title.toUpperCase()}{isMinimized ? ' [MINIMIZED]' : '.EXE'}
                  </span>

                  {isMinimized ? (
                    <button
                      className="retro-restore-link"
                      onClick={() => toggleMinimize(project.id)}
                    >
                      [EXPAND]
                    </button>
                  ) : (
                    <span className="window-status-tag">ACTIVE</span>
                  )}
                </div>

                {/* Render Window Body only when NOT minimized */}
                {!isMinimized && (
                  <div
                    className="project-card-body project-card-clickable"
                    role="button"
                    tabIndex={0}
                    aria-label={`Open details for ${project.title}`}
                    onClick={() => openProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openProject(project);
                      }
                    }}
                    onMouseEnter={() => retroSound.playHover()}
                  >
                    <div className="project-meta">
                      <div className="project-badges-group">
                        <span className="project-category-badge">{project.category}</span>
                        {project.badge && (
                          <span className="retro-badge project-badge">{project.badge}</span>
                        )}
                      </div>
                      <div className="project-links">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="retro-icon-link"
                            title="GitHub Repository"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Github size={16} />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="retro-icon-link"
                            title="Live Preview"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                    </div>

                    <h3 className="project-card-title">{project.title}</h3>
                    <p className="project-card-description">{project.description}</p>

                    {/* Tech Stack Pills */}
                    <div className="project-tags">
                      {project.tags.map((tag, idx) => (
                        <span key={idx} className="retro-badge">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="project-expand-hint">
                      <span>[CLICK TO EXPAND]</span>
                      <span className="expand-arrow">→</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal Popup */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />

      <style>{`
        .restore-windows-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1.25rem;
          margin-bottom: 2.5rem;
          background: var(--bg-card);
          border: var(--border-width) solid var(--border-color);
        }

        .restore-info {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-family: var(--font-pixel);
          font-size: 0.65rem;
          font-weight: 700;
        }

        .status-dot-warning {
          width: 8px;
          height: 8px;
          background: var(--accent-magenta);
          border: 1px solid var(--border-color);
        }

        .projects-grid {
          gap: 2.5rem;
          align-items: start;
        }

        .project-window {
          display: flex;
          flex-direction: column;
          transition: all var(--transition-normal);
          align-self: start;
        }

        .project-window-featured {
          grid-column: 1 / -1;
        }

        .project-window-minimized {
          box-shadow: 3px 3px 0px var(--border-color);
          align-self: start;
          height: auto;
        }

        .retro-window-controls {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .retro-control-btn {
          width: 16px;
          height: 16px;
          border-radius: 0px;
          border: 1.5px solid var(--border-color);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 900;
          line-height: 1;
          padding: 0;
          cursor: pointer;
          transition: transform 0.1s ease, box-shadow 0.1s ease;
          user-select: none;
        }

        .retro-control-btn:hover {
          transform: translate(-1px, -1px);
          box-shadow: 1px 1px 0px var(--border-color);
        }

        .btn-close {
          background: var(--accent-magenta);
          color: #E8E4D4;
        }

        .btn-minimize {
          background: var(--accent-yellow);
          color: #171717;
        }

        .btn-maximize {
          background: var(--accent-cyan);
          color: #171717;
        }

        .window-status-tag {
          font-family: var(--font-pixel);
          font-size: 0.55rem;
          color: var(--text-muted);
        }

        .retro-restore-link {
          font-family: var(--font-pixel);
          font-size: 0.6rem;
          font-weight: 700;
          color: var(--accent-yellow);
          cursor: pointer;
          background: none;
          border: none;
        }

        .project-badge {
          background: var(--accent-yellow);
          color: #171717;
          border-radius: 0px;
          box-shadow: 2px 2px 0px var(--border-color);
          font-size: 0.56rem;
          padding: 0.2rem 0.5rem;
        }

        .project-card-body {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .project-card-clickable {
          cursor: pointer;
        }

        .project-card-clickable:focus-visible {
          outline: 3px solid var(--accent-yellow);
          outline-offset: -3px;
        }

        .project-card-clickable:hover .project-expand-hint {
          color: var(--text-primary);
        }

        .project-card-clickable:hover .expand-arrow {
          transform: translateX(4px);
        }

        .project-expand-hint {
          margin-top: 1.25rem;
          padding-top: 0.85rem;
          border-top: 2px dashed var(--border-color);
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: var(--font-pixel);
          font-size: 0.56rem;
          font-weight: 700;
          color: var(--text-muted);
          letter-spacing: 0.04em;
          transition: color var(--transition-fast);
        }

        .expand-arrow {
          font-size: 0.85rem;
          transition: transform var(--transition-fast);
        }

        .project-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          flex-wrap: wrap;
          margin-bottom: 1rem;
        }

        .project-badges-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .project-category-badge {
          font-family: var(--font-pixel);
          font-size: 0.58rem;
          font-weight: 700;
          color: #E8E4D4;
          background: var(--accent-magenta);
          padding: 0.2rem 0.5rem;
          border-radius: 0px;
          border: 1.5px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          text-transform: uppercase;
          letter-spacing: 0.02em;
        }

        .project-links {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .retro-icon-link {
          width: 32px;
          height: 32px;
          border-radius: 0px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-card);
          border: 1.5px solid var(--border-color);
          color: var(--text-primary);
          transition: all var(--transition-fast);
        }

        .retro-icon-link:hover {
          background: var(--accent-yellow);
          transform: translate(1px, 1px);
        }

        .project-card-title {
          font-size: 1.35rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
          text-transform: uppercase;
        }

        .project-card-description {
          font-size: 0.98rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          line-height: 1.6;
          flex-grow: 1;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
      `}</style>
    </section>
  );
}
