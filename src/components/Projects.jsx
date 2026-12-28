import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  FolderGit2,
  ExternalLink,
  Github,
  RotateCcw,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import ProjectModal from './ProjectModal';
import { retroSound } from '../utils/soundEffects';

export default function Projects({ projects = [] }) {
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [minimizedIds, setMinimizedIds] = useState(new Set());
  const [closedIds, setClosedIds] = useState(new Set());
  const [activeIndex, setActiveIndex] = useState(0);

  const trackRef = useRef(null);
  const visualIndexRef = useRef(0);
  const scrollEndTimerRef = useRef(null);
  const isJumpingRef = useRef(false);

  const visibleProjects = useMemo(
    () => projects.filter((p) => !closedIds.has(p.id)),
    [projects, closedIds]
  );

  const count = visibleProjects.length;
  const isCircular = count > 1;

  // Triple-render for seamless infinite circular scrolling: [clone | real | clone]
  const renderedSlides = useMemo(() => {
    if (!isCircular) {
      return visibleProjects.map((project, idx) => ({
        project,
        copy: 0,
        realIndex: idx,
        isClone: false
      }));
    }
    return [0, 1, 2].flatMap((copy) =>
      visibleProjects.map((project, idx) => ({
        project,
        copy,
        realIndex: idx,
        isClone: copy !== 1
      }))
    );
  }, [visibleProjects, isCircular]);

  const getSlideLeft = useCallback((idx) => {
    const track = trackRef.current;
    const el = track?.children[idx];
    if (!track || !el) return 0;
    return el.offsetLeft - track.offsetLeft;
  }, []);

  const jumpToVisualIndex = useCallback(
    (idx) => {
      const track = trackRef.current;
      if (!track || !track.children[idx]) return;
      isJumpingRef.current = true;
      track.scrollTo({ left: getSlideLeft(idx), behavior: 'auto' });
      visualIndexRef.current = idx;
      requestAnimationFrame(() => {
        isJumpingRef.current = false;
      });
    },
    [getSlideLeft]
  );

  // Position cleanly at the start of the middle (real) copy on mount or when list length changes
  useEffect(() => {
    if (count === 0) return;
    const safeReal = Math.min(activeIndex, count - 1);
    if (safeReal !== activeIndex) setActiveIndex(safeReal);

    const startVisual = isCircular ? count + safeReal : 0;
    const frame = requestAnimationFrame(() => {
      jumpToVisualIndex(startVisual);
    });
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, isCircular]);

  // Keep slide aligned when viewport resizes
  useEffect(() => {
    const handleResize = () => {
      if (count === 0) return;
      jumpToVisualIndex(visualIndexRef.current);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(scrollEndTimerRef.current);
    };
  }, [count, jumpToVisualIndex]);

  const openProject = (project) => {
    retroSound.playWindowMaximize();
    setActiveModalProject(project);
  };

  const toggleMinimize = (id) => {
    setMinimizedIds((prev) => {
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
    setClosedIds((prev) => new Set(prev).add(id));
  };

  const restoreAllProjects = () => {
    retroSound.playWindowMaximize();
    setClosedIds(new Set());
    setMinimizedIds(new Set());
    setActiveIndex(0);
    requestAnimationFrame(() => {
      jumpToVisualIndex(projects.length > 1 ? projects.length : 0);
    });
  };

  const scheduleNormalize = useCallback(() => {
    clearTimeout(scrollEndTimerRef.current);
    scrollEndTimerRef.current = setTimeout(() => {
      if (!isCircular) return;
      const cur = visualIndexRef.current;
      if (cur < count || cur >= count * 2) {
        const real = ((cur % count) + count) % count;
        jumpToVisualIndex(count + real);
      }
    }, 220);
  }, [isCircular, count, jumpToVisualIndex]);

  // Always slides forward (+1) or backward (-1) seamlessly like a circular linked list
  const stepSlide = (delta) => {
    const track = trackRef.current;
    if (!track || !isCircular) return;

    let currentVisual = visualIndexRef.current;
    // Normalize instantaneously if we ran too close to either absolute edge during rapid clicks
    if (currentVisual + delta < 0 || currentVisual + delta >= renderedSlides.length) {
      const real = ((currentVisual % count) + count) % count;
      currentVisual = count + real;
      jumpToVisualIndex(currentVisual);
    }

    const targetVisual = currentVisual + delta;
    const realTarget = ((targetVisual % count) + count) % count;

    retroSound.playClick();
    visualIndexRef.current = targetVisual;
    setActiveIndex(realTarget);
    track.scrollTo({ left: getSlideLeft(targetVisual), behavior: 'smooth' });
    scheduleNormalize();
  };

  const jumpToRealDot = (realIndex) => {
    const track = trackRef.current;
    if (!track || count === 0) return;

    const targetVisual = isCircular ? count + realIndex : realIndex;
    retroSound.playClick();
    visualIndexRef.current = targetVisual;
    setActiveIndex(realIndex);
    track.scrollTo({ left: getSlideLeft(targetVisual), behavior: 'smooth' });
    scheduleNormalize();
  };

  const handleTrackScroll = () => {
    if (isJumpingRef.current) return;
    const track = trackRef.current;
    if (!track || track.children.length === 0 || count === 0) return;

    const scrollLeft = track.scrollLeft;
    let closestIdx = 0;
    let smallestDist = Infinity;

    Array.from(track.children).forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft - track.offsetLeft - scrollLeft);
      if (dist < smallestDist) {
        smallestDist = dist;
        closestIdx = idx;
      }
    });

    visualIndexRef.current = closestIdx;
    const realIdx = ((closestIdx % count) + count) % count;
    if (realIdx !== activeIndex) {
      setActiveIndex(realIdx);
    }

    if (isCircular) {
      scheduleNormalize();
    }
  };

  const paddedCurrent = String(count > 0 ? activeIndex + 1 : 0).padStart(2, '0');
  const paddedTotal = String(count).padStart(2, '0');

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
            Swipe or use the arrows to browse case studies — click any card to open the full breakdown.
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
              type="button"
              className="retro-btn retro-btn-yellow btn-xs"
              onClick={restoreAllProjects}
              onMouseEnter={() => retroSound.playHover()}
            >
              <RotateCcw size={12} />
              <span>RESTORE ALL</span>
            </button>
          </div>
        )}

        {/* Horizontal Carousel Controls */}
        {visibleProjects.length > 0 && (
          <div className="projects-carousel-bar">
            <div className="carousel-status">
              <span className="carousel-counter">
                CARD {paddedCurrent} / {paddedTotal}
              </span>
              <div className="carousel-dots" role="tablist" aria-label="Jump to project">
                {visibleProjects.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Show ${project.title}`}
                    className={`carousel-dot ${idx === activeIndex ? 'is-active' : ''}`}
                    onClick={() => jumpToRealDot(idx)}
                    onMouseEnter={() => retroSound.playHover()}
                  />
                ))}
              </div>
            </div>

            <div className="carousel-arrows">
              <button
                type="button"
                className="retro-btn retro-btn-light carousel-arrow-btn"
                disabled={!isCircular}
                onClick={() => stepSlide(-1)}
                onMouseEnter={() => {
                  if (isCircular) retroSound.playHover();
                }}
                aria-label="Previous project"
              >
                <ChevronLeft size={15} />
                <span>PREV</span>
              </button>
              <button
                type="button"
                className="retro-btn retro-btn-yellow carousel-arrow-btn"
                disabled={!isCircular}
                onClick={() => stepSlide(1)}
                onMouseEnter={() => {
                  if (isCircular) retroSound.playHover();
                }}
                aria-label="Next project"
              >
                <span>NEXT</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}

        {/* Horizontal Snap Carousel Track */}
        <div
          className="projects-carousel-track"
          ref={trackRef}
          onScroll={handleTrackScroll}
          aria-label="Projects horizontal carousel"
        >
          {renderedSlides.map(({ project, copy, isClone }) => {
            const isMinimized = minimizedIds.has(project.id);

            return (
              <div
                key={`${copy}-${project.id}`}
                aria-hidden={isClone || undefined}
                className={`retro-window project-window project-slide ${project.featured ? 'project-window-featured' : ''} ${isMinimized ? 'project-window-minimized' : ''}`}
              >
                {/* Retro Window Border Header with Interactive Window Control Buttons */}
                <div className="retro-window-header">
                  <div className="retro-window-controls">
                    <button
                      type="button"
                      tabIndex={isClone ? -1 : undefined}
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
                      type="button"
                      tabIndex={isClone ? -1 : undefined}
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
                      type="button"
                      tabIndex={isClone ? -1 : undefined}
                      className="retro-control-btn btn-minimize"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMinimize(project.id);
                      }}
                      title={isMinimized ? 'Expand Card' : 'Minimize Card (Collapses to title bar)'}
                      aria-label="Minimize Window"
                    >
                      −
                    </button>
                  </div>

                  <span className="retro-window-title">
                    APP://{project.title.toUpperCase()}{isMinimized ? ' [MIN]' : '.EXE'}
                  </span>

                  {isMinimized ? (
                    <button
                      type="button"
                      className="retro-restore-link"
                      onClick={() => toggleMinimize(project.id)}
                    >
                      [OPEN]
                    </button>
                  ) : (
                    <span className="window-status-tag">
                      {project.featured ? 'THESIS' : 'ACTIVE'}
                    </span>
                  )}
                </div>

                {/* Render Window Body only when NOT minimized */}
                {!isMinimized && (
                  <div
                    className="project-card-body project-card-clickable"
                    role="button"
                    tabIndex={isClone ? -1 : 0}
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
          gap: 1rem;
          flex-wrap: wrap;
          padding: 0.75rem 1.25rem;
          margin-bottom: 1.5rem;
          background: var(--bg-card);
          border: var(--border-width) solid var(--border-color);
        }

        .restore-info {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-family: var(--font-pixel);
          font-size: 0.6rem;
          font-weight: 700;
        }

        .status-dot-warning {
          width: 8px;
          height: 8px;
          background: var(--accent-magenta);
          border: 1px solid var(--border-color);
        }

        /* Carousel Controls Bar */
        .projects-carousel-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 1.25rem;
        }

        .carousel-status {
          display: flex;
          align-items: center;
          gap: 0.9rem;
          flex-wrap: wrap;
        }

        .carousel-counter {
          font-family: var(--font-pixel);
          font-size: 0.56rem;
          font-weight: 700;
          padding: 0.3rem 0.6rem;
          background: var(--bg-card);
          color: var(--text-primary);
          border: 2px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
        }

        .carousel-dots {
          display: flex;
          align-items: center;
          gap: 0.45rem;
        }

        .carousel-dot {
          width: 14px;
          height: 14px;
          background: var(--bg-card-secondary);
          border: 2px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          transition: transform var(--transition-fast), background-color var(--transition-fast);
        }

        .carousel-dot:hover {
          transform: translate(-1px, -1px);
          background: var(--accent-cyan);
        }

        .carousel-dot.is-active {
          width: 26px;
          background: var(--accent-yellow);
        }

        .carousel-arrows {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .carousel-arrow-btn {
          padding: 0.45rem 0.8rem;
          font-size: 0.58rem;
          gap: 0.35rem;
        }

        .carousel-arrow-btn:disabled {
          opacity: 0.4;
          transform: none !important;
          box-shadow: 2px 2px 0px var(--border-color) !important;
          pointer-events: none;
        }

        /* Horizontal Snap Track (scroll-behavior auto lets circular jump stay invisible) */
        .projects-carousel-track {
          display: flex;
          align-items: stretch;
          gap: 1.5rem;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scroll-behavior: auto;
          padding: 4px 6px 14px 4px;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .projects-carousel-track::-webkit-scrollbar {
          display: none;
        }

        .project-slide {
          flex: 0 0 calc(46% - 0.75rem);
          min-width: 0;
          scroll-snap-align: start;
        }

        .project-window {
          display: flex;
          flex-direction: column;
          transition: transform var(--transition-normal), box-shadow var(--transition-normal);
        }

        .project-window-featured {
          box-shadow: 5px 5px 0px var(--accent-yellow), 8px 8px 0px var(--border-color);
        }

        .project-window-featured:hover {
          box-shadow: 7px 7px 0px var(--accent-yellow), 10px 10px 0px var(--border-color);
        }

        .project-window-minimized {
          box-shadow: 3px 3px 0px var(--border-color);
          align-self: flex-start;
          height: auto;
        }

        .retro-window-controls {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          flex-shrink: 0;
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

        .retro-window-title {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          margin: 0 0.5rem;
        }

        .window-status-tag {
          font-family: var(--font-pixel);
          font-size: 0.52rem;
          color: var(--accent-yellow);
          flex-shrink: 0;
        }

        .retro-restore-link {
          font-family: var(--font-pixel);
          font-size: 0.56rem;
          font-weight: 700;
          color: var(--accent-yellow);
          cursor: pointer;
          background: none;
          border: none;
          flex-shrink: 0;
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
          padding: 1.6rem;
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
          font-size: 0.54rem;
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
          font-size: 0.56rem;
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
          font-size: 0.96rem;
          color: var(--text-secondary);
          margin-bottom: 1.35rem;
          line-height: 1.6;
          flex-grow: 1;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }

        @media (max-width: 992px) {
          .project-slide {
            flex: 0 0 64%;
          }
        }

        @media (max-width: 768px) {
          .project-slide {
            flex: 0 0 88%;
          }

          .project-card-body {
            padding: 1.35rem;
          }

          .projects-carousel-track::-webkit-scrollbar {
            display: none;
          }

          .projects-carousel-track {
            scrollbar-width: none;
          }

          .carousel-arrow-btn {
            padding: 0.4rem 0.65rem;
            font-size: 0.54rem;
          }
        }
      `}</style>
    </section>
  );
}
