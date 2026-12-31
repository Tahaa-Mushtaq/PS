import React from 'react';
import { User, Code, Zap, Eye } from 'lucide-react';

export default function About({ personalInfo, stats }) {
  const coreValues = [
    {
      icon: <Eye size={22} />,
      title: "Analytical & Research Rigor",
      description: "Approaching complex questions with statistical thinking, structured inquiry, and evidence-backed evaluation."
    },
    {
      icon: <Code size={22} />,
      title: "Applied AI & Systems",
      description: "Translating theoretical concepts and LLM workflows into reliable, maintainable, and practical data-driven tools."
    },
    {
      icon: <Zap size={22} />,
      title: "Leadership & Collaboration",
      description: "Combining technical execution with clear communication, initiative, and cross-functional teamwork across labs and industry."
    }
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <User size={14} />
            <span>01. ABOUT ME</span>
          </div>
          <h2 className="section-title">
            ACADEMIC & <span className="gradient-text">ENGINEERING</span>
          </h2>
          <p className="section-subtitle">
            Bridging strong academic foundations, quantitative research, and applied AI engineering.
          </p>
        </div>

        {/* Bio Grid */}
        <div className="about-grid">
          <div className="retro-window about-text-window">
            <div className="retro-window-header">
              <div className="retro-window-dots">
                <span className="retro-dot dot-red"></span>
                <span className="retro-dot dot-yellow"></span>
                <span className="retro-dot dot-green"></span>
              </div>
              <span className="retro-window-title">SYS_BIO.TXT</span>
            </div>

            <div className="about-window-body">
              <h3 className="about-heading">PROFILE SUMMARY</h3>
              <p className="about-paragraph">
                {personalInfo.bio}
              </p>
              <p className="about-paragraph">
                Whether contributing to enterprise AI tooling, synthesizing quantitative research, or exploring open problems for graduate study, I bring curiosity, structured analytical thinking, and a commitment to measurable impact.
              </p>
              <div className="about-location">
                <span className="retro-badge">📍 {personalInfo.location}</span>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="stats-grid">
            {stats.map((stat, idx) => (
              <div key={idx} className="retro-window stat-window">
                <div className="retro-window-header">
                  <span className="retro-window-title">METRIC_0{idx + 1}</span>
                </div>
                <div className="stat-body">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slim Core Principles Strip */}
        <div className="retro-window principles-strip">
          <div className="retro-window-header">
            <div className="retro-window-dots">
              <span className="retro-dot dot-red"></span>
              <span className="retro-dot dot-yellow"></span>
              <span className="retro-dot dot-green"></span>
            </div>
            <span className="retro-window-title">CORE_PRINCIPLES.SYS</span>
          </div>
          <div className="principles-grid">
            {coreValues.map((value, idx) => (
              <div key={idx} className="principle-item">
                <div className={`principle-icon-box icon-accent-${idx}`}>
                  {value.icon}
                </div>
                <div className="principle-copy">
                  <h4 className="principle-title">{value.title}</h4>
                  <p className="principle-desc">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .about-text-window {
          display: flex;
          flex-direction: column;
        }

        .about-window-body {
          padding: 2rem;
        }

        .about-heading {
          font-size: 1.4rem;
          margin-bottom: 1rem;
          font-weight: 800;
          text-transform: uppercase;
        }

        .about-paragraph {
          font-size: 1.05rem;
          color: var(--text-secondary);
          margin-bottom: 1.25rem;
          line-height: 1.7;
        }

        .about-location {
          margin-top: 1.5rem;
          padding-top: 1rem;
          border-top: 2px dashed var(--border-color);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
        }

        .stat-window {
          display: flex;
          flex-direction: column;
        }

        .stat-body {
          padding: 1.5rem 1rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: var(--bg-card);
        }

        .stat-value {
          font-family: var(--font-pixel);
          font-size: 1.6rem;
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 0.5rem;
          color: #171717;
          background: var(--accent-yellow);
          padding: 0.15rem 0.5rem;
          border-radius: 0px;
          border: 2px solid var(--border-color);
          box-shadow: 3px 3px 0px var(--border-color);
          letter-spacing: 0.02em;
        }

        .stat-label {
          font-family: var(--font-pixel);
          font-size: 0.6rem;
          font-weight: 700;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }

        .principles-strip:hover {
          transform: none;
          box-shadow: 5px 5px 0px var(--border-color);
        }

        .principles-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
        }

        .principle-item {
          display: flex;
          align-items: flex-start;
          gap: 0.9rem;
          padding: 1.2rem 1.35rem;
        }

        .principle-item + .principle-item {
          border-left: 2px dashed var(--border-color);
        }

        .principle-icon-box {
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          border: 2px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .principle-icon-box.icon-accent-0 {
          background: var(--accent-yellow);
          color: #171717;
        }

        .principle-icon-box.icon-accent-1 {
          background: var(--accent-cyan);
          color: #171717;
        }

        .principle-icon-box.icon-accent-2 {
          background: var(--accent-magenta);
          color: #E8E4D4;
        }

        .principle-copy {
          min-width: 0;
        }

        .principle-title {
          font-size: 0.95rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
          text-transform: uppercase;
        }

        .principle-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.45;
          margin: 0;
        }

        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr;
          }
          .principles-grid {
            grid-template-columns: 1fr;
          }
          .principle-item + .principle-item {
            border-left: none;
            border-top: 2px dashed var(--border-color);
          }
          .principle-item {
            padding: 1rem 1.15rem;
          }
        }
      `}</style>
    </section>
  );
}
