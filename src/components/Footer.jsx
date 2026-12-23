import React from 'react';
import { ArrowUp, Terminal, Heart } from 'lucide-react';

export default function Footer({ personalInfo }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="retro-window footer-window">
          <div className="retro-window-header">
            <div className="retro-window-dots">
              <span className="retro-dot dot-red"></span>
              <span className="retro-dot dot-yellow"></span>
              <span className="retro-dot dot-green"></span>
            </div>
            <span className="retro-window-title">SYSTEM_FOOTER.SYS</span>
          </div>

          <div className="footer-body">
            <div className="footer-top">
              <div className="footer-brand">
                <div className="brand-logo">
                  <Terminal size={18} />
                  <span>{personalInfo.name.split(' ')[0]}<span className="retro-brand-accent">.EXE</span></span>
                </div>
                <p className="footer-tagline">
                  Building AI-powered systems and data-driven insights across industry and research.
                </p>
              </div>

              {/* Quick Links */}
              <div className="footer-links-group">
                <h4 className="footer-links-title">NAVIGATION</h4>
                <ul className="footer-links-list">
                  <li><a href="#hero">HOME</a></li>
                  <li><a href="#about">ABOUT</a></li>
                  <li><a href="#skills">SKILLS</a></li>
                  <li><a href="#projects">PROJECTS</a></li>
                  <li><a href="#experience">EXPERIENCE</a></li>
                  <li><a href="#education">EDUCATION</a></li>
                  <li><a href="#contact">CONTACT</a></li>
                </ul>
              </div>

              {/* Back to Top */}
              <div className="footer-top-action">
                <button onClick={scrollToTop} className="retro-btn retro-btn-yellow btn-sm" title="Back to Top">
                  <span>TOP</span>
                  <ArrowUp size={14} />
                </button>
              </div>
            </div>

            {/* Footer Bottom */}
            <div className="footer-bottom">
              <div className="footer-copyright">
                © {new Date().getFullYear()} {personalInfo.name.toUpperCase()}. ALL RIGHTS RESERVED.
              </div>
              <div className="footer-credit">
                BUILT WITH <Heart size={14} className="heart-icon" /> USING REACT & RETRO CSS
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          padding: 3rem 0 3rem 0;
        }

        .footer-window {
          background: var(--bg-card);
        }

        .footer-body {
          padding: 2.5rem;
        }

        .footer-top {
          display: grid;
          grid-template-columns: 1.5fr 1fr 0.8fr;
          gap: 3rem;
          padding-bottom: 2rem;
          border-bottom: 2px dashed var(--border-color);
          margin-bottom: 1.5rem;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-heading);
          font-size: 1.3rem;
          font-weight: 800;
          margin-bottom: 0.85rem;
          text-transform: uppercase;
        }

        .footer-tagline {
          font-size: 0.95rem;
          color: var(--text-secondary);
          max-width: 380px;
          line-height: 1.6;
        }

        .footer-links-title {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          font-weight: 800;
          margin-bottom: 1rem;
          letter-spacing: 0.04em;
        }

        .footer-links-list {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.6rem;
        }

        .footer-links-list a {
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-secondary);
          transition: color var(--transition-fast);
        }

        .footer-links-list a:hover {
          color: var(--text-primary);
          text-decoration: underline;
        }

        .footer-top-action {
          display: flex;
          align-items: flex-start;
          justify-content: flex-end;
        }

        .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-muted);
          flex-wrap: wrap;
          gap: 1rem;
        }

        .footer-credit {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .heart-icon {
          color: var(--accent-peach);
          fill: var(--accent-peach);
        }

        @media (max-width: 768px) {
          .footer-top {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .footer-top-action {
            justify-content: flex-start;
          }
        }
      `}</style>
    </footer>
  );
}
