import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, Github, Linkedin, Twitter, Mail, ChevronUp, ChevronDown, Sparkles } from 'lucide-react';
import { retroSound } from '../utils/soundEffects';
import TypewriterText from './TypewriterText';
import DocumentModal from './DocumentModal';

export default function Hero({ personalInfo }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isDocModalOpen, setIsDocModalOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date) => {
    const pad = (num) => String(num).padStart(2, '0');
    const day = pad(date.getDate());
    const month = pad(date.getMonth() + 1);
    const year = date.getFullYear();
    const hours = pad(date.getHours() % 12 || 12);
    const minutes = pad(date.getMinutes());
    const seconds = pad(date.getSeconds());
    const ampm = date.getHours() >= 12 ? 'PM' : 'AM';

    return `${day}/${month}/${year} — ${hours}:${minutes}:${seconds} ${ampm}`;
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        {/* Main Hero Window (Left Large Panel matching reference) */}
        <div className="retro-window main-hero-window">
          <div className="retro-window-header">
            <span className="window-date">{formatDate(currentTime)}</span>
            <div className="retro-window-dots">
              <span className="retro-dot dot-red"></span>
              <span className="retro-dot dot-yellow"></span>
              <span className="retro-dot dot-green"></span>
            </div>
          </div>

          <div className="hero-window-body">
            <div className="hero-main-content">
              {/* Graphic Icon / Illustration Header */}
              <div className="hero-graphic-box">
                <div className="sparkle-burst">
                  <Sparkles size={48} className="hero-icon-svg" />
                </div>
              </div>

              {/* Title & Tagline */}
              <h1 className="hero-title">
                HI, I'M <span className="gradient-text">{personalInfo.name.toUpperCase()}</span>
              </h1>

              {/* Retro Typewriter Role Console */}
              <div className="hero-role-console">
                <div className="hero-role-main">
                  <span className="role-prefix-tag">ROLE:</span>
                  <TypewriterText
                    words={personalInfo.roles || [personalInfo.title]}
                    prefix="> "
                    cursorStyle="block"
                    enableSound={true}
                    className="hero-typed-text"
                  />
                </div>
              </div>

              <p className="hero-description">{personalInfo.tagline}</p>

              {/* Retro CTA Group */}
              <div className="hero-cta-group">
                <a
                  href="#projects"
                  className="retro-btn retro-btn-yellow"
                  onClick={() => retroSound.playClick()}
                  onMouseEnter={() => retroSound.playHover()}
                >
                  <span>VIEW PROJECTS!</span>
                  <ArrowRight size={18} />
                </a>
                <a
                  href="#contact"
                  className="retro-btn retro-btn-dark"
                  onClick={() => retroSound.playClick()}
                  onMouseEnter={() => retroSound.playHover()}
                >
                  <span>SAY HI.</span>
                </a>
                <button
                  type="button"
                  className="retro-btn retro-btn-peach"
                  title="Choose Academic CV or Industry Resume"
                  onClick={() => {
                    retroSound.playWindowMaximize();
                    setIsDocModalOpen(true);
                  }}
                  onMouseEnter={() => retroSound.playHover()}
                >
                  <Download size={16} />
                  <span>CV / RESUME</span>
                </button>
              </div>
            </div>

            {/* Retro Right Scrollbar (decorative) */}
            <div className="hero-scroll-bar" aria-hidden="true">
              <div className="scroll-btn scroll-up">
                <ChevronUp size={16} />
              </div>
              <div className="scroll-track">
                <div className="scroll-thumb"></div>
              </div>
              <div className="scroll-btn scroll-down">
                <ChevronDown size={16} />
              </div>
            </div>
          </div>
        </div>

        {/* Side Stack Windows (Right Side matching reference image layout) */}
        <div className="hero-side-stack">
          {/* Side Window 1: Code / Profile Summary */}
          <div className="retro-window side-window-1">
            <div className="retro-window-header">
              <div className="retro-window-dots">
                <span className="retro-dot dot-red"></span>
                <span className="retro-dot dot-yellow"></span>
                <span className="retro-dot dot-green"></span>
              </div>
              <span className="retro-window-title">PROFILE.LOG</span>
            </div>
            <div className="side-window-body">
              <div className="retro-status-pill">
                <span className="status-dot"></span>
                <span>{personalInfo.availability}</span>
              </div>
              <div className="retro-log-terminal">
                {(personalInfo.profileHighlights || [
                  { tag: 'FOCUS', text: 'Applied LLMs, NLP & Quantitative Research' },
                  { tag: 'DOMAINS', text: 'AI Systems • Data Analytics • Document Intelligence' },
                  { tag: 'APPROACH', text: 'Analytical rigor, research depth & practical impact' },
                  { tag: 'GOAL', text: 'AI/Data Industry Roles • Graduate Studies & Research' }
                ]).map((item, idx) => (
                  <div key={idx} className="retro-log-line">
                    <span className="log-prompt">&gt;</span>
                    <span className="log-tag">{item.tag}</span>
                    <span className="log-text">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side Window 2: Status Card */}
          <div className="retro-window side-popup-card">
            <div className="popup-header">
              <span className="popup-title">STATUS: ACTIVE</span>
              <div className="retro-window-dots" aria-hidden="true">
                <span className="retro-dot dot-red"></span>
                <span className="retro-dot dot-yellow"></span>
                <span className="retro-dot dot-green"></span>
              </div>
            </div>
            <p className="popup-text">Location: {personalInfo.location}</p>
          </div>

          {/* Side Window 3: Social Links Card */}
          <div className="retro-window side-popup-card social-popup">
            <div className="popup-header">
              <span className="popup-title">CONNECT_CHANNELS</span>
              <div className="retro-window-dots" aria-hidden="true">
                <span className="retro-dot dot-red"></span>
                <span className="retro-dot dot-yellow"></span>
                <span className="retro-dot dot-green"></span>
              </div>
            </div>
            <div className="social-icons-retro">
              {personalInfo.github && (
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="retro-badge" title="GitHub">
                  <Github size={14} /> GitHub
                </a>
              )}
              {personalInfo.linkedin && (
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="retro-badge" title="LinkedIn">
                  <Linkedin size={14} /> LinkedIn
                </a>
              )}
              {personalInfo.twitter && personalInfo.twitter !== '#' && (
                <a href={personalInfo.twitter} target="_blank" rel="noreferrer" className="retro-badge" title="Twitter">
                  <Twitter size={14} /> Twitter
                </a>
              )}
              {personalInfo.email && (
                <a href={`mailto:${personalInfo.email}`} className="retro-badge" title="Email">
                  <Mail size={14} /> Email
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <DocumentModal
        isOpen={isDocModalOpen}
        onClose={() => setIsDocModalOpen(false)}
        documents={personalInfo.documents || []}
        email={personalInfo.email}
      />

      <style>{`
        .hero-section {
          min-height: calc(100vh - var(--header-height));
          display: flex;
          align-items: center;
          position: relative;
          padding-top: calc(var(--header-height) + 1.5rem);
          padding-bottom: 3.5rem;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 2rem;
          align-items: stretch;
        }

        /* Main Hero Window */
        .main-hero-window {
          display: flex;
          flex-direction: column;
          background: var(--bg-card);
        }

        .window-date {
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 0.9rem;
          letter-spacing: 0.05em;
        }

        .hero-window-body {
          display: flex;
          flex: 1;
          position: relative;
        }

        .hero-main-content {
          flex: 1;
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .hero-graphic-box {
          margin-bottom: 1.5rem;
        }

        .sparkle-burst {
          width: 70px;
          height: 70px;
          background: var(--accent-yellow);
          border: var(--border-width) solid var(--border-color);
          border-radius: 14px;
          box-shadow: 4px 4px 0px var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
        }

        .hero-title {
          font-size: clamp(2.2rem, 4vw, 3.5rem);
          font-weight: 900;
          letter-spacing: -0.02em;
          margin-bottom: 0.5rem;
          line-height: 1.1;
        }

        /* Hero Typewriter Console */
        .hero-role-console {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: var(--bg-card-secondary);
          border: var(--border-width) solid var(--border-color);
          box-shadow: 3px 3px 0px var(--border-color);
          padding: 0.5rem 0.85rem;
          border-radius: 6px;
          margin-bottom: 1.25rem;
          min-height: 48px;
          flex-wrap: wrap;
        }

        .hero-role-main {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          flex-wrap: wrap;
        }

        .role-prefix-tag {
          font-family: var(--font-pixel-alt, var(--font-mono));
          font-size: 0.72rem;
          font-weight: 800;
          background: var(--accent-yellow);
          color: #171717;
          padding: 2px 7px;
          border-radius: 3px;
          border: 1.5px solid var(--border-color);
          letter-spacing: 0.05em;
          box-shadow: 1px 1px 0px var(--border-color);
        }

        .hero-typed-text {
          font-family: var(--font-mono);
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .hero-description {
          font-size: 1.05rem;
          color: var(--text-secondary);
          max-width: 580px;
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .hero-cta-group {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        /* Hero Scrollbar Element (Matching Reference Image) */
        .hero-scroll-bar {
          width: 48px;
          background: var(--bg-header);
          border-left: var(--border-width) solid var(--border-color);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          padding: 0.5rem 0;
        }

        .scroll-btn {
          width: 32px;
          height: 32px;
          background: var(--bg-card);
          color: var(--text-primary);
          border: 2px solid var(--border-color);
          border-radius: 0px;
          box-shadow: 2px 2px 0px var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
        }

        .scroll-track {
          flex: 1;
          width: 24px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 0px;
          margin: 0.5rem 0;
          position: relative;
          padding: 4px;
        }

        .scroll-thumb {
          width: 100%;
          height: 50px;
          background: var(--bg-card);
          border: 2px solid var(--border-color);
          border-radius: 0px;
        }

        /* Side Stack Layout */
        .hero-side-stack {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .side-window-1 {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .side-window-body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .retro-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.35rem 0.85rem;
          background: var(--accent-cyan);
          color: #171717;
          font-family: var(--font-pixel);
          font-size: 0.8rem;
          font-weight: 700;
          border: 2px solid var(--border-color);
          border-radius: 0px;
          box-shadow: 2px 2px 0px var(--border-color);
          letter-spacing: 0.04em;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 0px;
          background: #171717;
        }

        /* Retro Terminal Log Box in PROFILE.LOG */
        .retro-log-terminal {
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
          padding: 0.85rem 1rem;
          background: var(--bg-card-secondary);
          border: var(--border-width) solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          border-radius: 6px;
          font-family: var(--font-mono);
        }

        .retro-log-line {
          display: flex;
          align-items: baseline;
          gap: 0.45rem;
          flex-wrap: wrap;
          line-height: 1.45;
        }

        .log-prompt {
          color: var(--accent-magenta);
          font-weight: 800;
          font-size: 0.85rem;
          user-select: none;
        }

        .log-tag {
          font-family: var(--font-pixel-alt, var(--font-mono));
          font-size: 0.68rem;
          font-weight: 800;
          background: var(--accent-yellow);
          color: #171717;
          padding: 1px 6px;
          border-radius: 3px;
          border: 1px solid var(--border-color);
          letter-spacing: 0.05em;
          box-shadow: 1px 1px 0px var(--border-color);
          user-select: none;
        }

        .log-text {
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: 0.01em;
        }

        /* Side Notification Cards (Matching bottom popups in reference image) */
        .side-popup-card {
          padding: 1rem 1.25rem;
          background: var(--bg-card);
        }

        .popup-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 0.8rem;
          margin-bottom: 0.4rem;
        }

        .popup-title {
          text-transform: uppercase;
        }

        .popup-text {
          font-size: 0.9rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .social-icons-retro {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        @media (max-width: 992px) {
          .hero-container {
            grid-template-columns: 1fr;
          }
          .hero-scroll-bar {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
