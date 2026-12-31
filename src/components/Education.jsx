import React, { useState } from 'react';
import {
  GraduationCap,
  Award,
  BookOpen,
  Calendar,
  MapPin,
  CheckSquare,
  Sparkles,
  Trophy,
  Compass
} from 'lucide-react';
import { retroSound } from '../utils/soundEffects';

const CERT_TABS = [
  {
    id: 'academic',
    label: 'ACADEMIC',
    icon: BookOpen
  },
  {
    id: 'non-academic',
    label: 'NON-ACADEMIC',
    icon: Trophy
  }
];

export default function Education({ education = [], certifications = [], academicInterests }) {
  const [activeMainTab, setActiveMainTab] = useState('degree');
  const [activeCertTab, setActiveCertTab] = useState('academic');

  const academicCerts = certifications.filter((cert) => (cert.category || 'academic') === 'academic');
  const nonAcademicCerts = certifications.filter((cert) => cert.category === 'non-academic');

  const certCounts = {
    academic: academicCerts.length,
    'non-academic': nonAcademicCerts.length
  };

  const activeCerts = activeCertTab === 'academic' ? academicCerts : nonAcademicCerts;

  const mainTabs = [
    {
      id: 'degree',
      label: 'DEGREE',
      file: 'DEGREE.EDU',
      icon: GraduationCap,
      accent: 'yellow'
    },
    ...(certifications.length > 0
      ? [
          {
            id: 'certs',
            label: 'CERTIFICATIONS',
            file: 'CERTS.SYS',
            icon: Award,
            accent: 'magenta'
          }
        ]
      : []),
    ...(academicInterests
      ? [
          {
            id: 'research',
            label: 'RESEARCH',
            file: 'RESEARCH.SYS',
            icon: Compass,
            accent: 'cyan'
          }
        ]
      : [])
  ];

  const currentTabConfig = mainTabs.find((t) => t.id === activeMainTab) || mainTabs[0];

  const handleMainTabChange = (tabId) => {
    if (tabId === activeMainTab) return;
    retroSound.playClick();
    setActiveMainTab(tabId);
  };

  return (
    <section id="education" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <GraduationCap size={14} />
            <span>05. EDUCATION &amp; CREDENTIALS</span>
          </div>
          <h2 className="section-title">
            ACADEMIC <span className="gradient-text">BACKGROUND</span>
          </h2>
          <p className="section-subtitle">
            Switch tabs to explore my degree, verified credentials, and research interests.
          </p>
        </div>

        {/* Single Unified Tabbed Retro Window */}
        <div className="edu-shell">
          {/* Attached OS Tab Strip */}
          <div className="edu-main-tabs" role="tablist" aria-label="Education sections">
            {mainTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = currentTabConfig.id === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`edu-main-tab accent-${tab.accent} ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleMainTabChange(tab.id)}
                  onMouseEnter={() => retroSound.playHover()}
                >
                  <Icon size={15} />
                  <span className="edu-tab-label">{tab.label}</span>
                  <span className="edu-tab-file">{tab.file}</span>
                </button>
              );
            })}
          </div>

          <div className="retro-window edu-main-window">
            <div className="retro-window-header">
              <div className="retro-window-dots">
                <span className="retro-dot dot-red"></span>
                <span className="retro-dot dot-yellow"></span>
                <span className="retro-dot dot-green"></span>
              </div>
              <span className="retro-window-title">{currentTabConfig.file}</span>
              <span className="edu-window-meta">{currentTabConfig.label}</span>
            </div>

            <div className="edu-panel-body" role="tabpanel" key={currentTabConfig.id}>
              {/* TAB 1: DEGREE */}
              {currentTabConfig.id === 'degree' &&
                education.map((edu, idx) => (
                  <div key={idx} className="edu-degree-panel">
                    <div className="edu-degree-top">
                      <div>
                        <h3 className="edu-degree-title">{edu.degree.toUpperCase()}</h3>
                        <div className="edu-institution-badge">{edu.institution}</div>
                      </div>

                      <div className="edu-degree-badges">
                        <span className="retro-badge">
                          <Calendar size={13} />
                          <span>{edu.period}</span>
                        </span>
                        {edu.gpa && (
                          <span className="retro-badge edu-gpa-badge">
                            <span>GPA: {edu.gpa}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="edu-location-row">
                      <MapPin size={14} />
                      <span>{edu.location}</span>
                      {edu.specialization && (
                        <span>
                          • Specialising in <strong>{edu.specialization}</strong>
                        </span>
                      )}
                    </div>

                    {edu.thesis && (
                      <div className="edu-thesis-box">
                        <span className="edu-thesis-label">THESIS:</span>
                        <span className="edu-thesis-title">{edu.thesis}</span>
                      </div>
                    )}

                    {/* Featured Academic Honors Callouts */}
                    {edu.honorsHighlight && edu.honorsHighlight.length > 0 && (
                      <div className="edu-honors-grid">
                        {edu.honorsHighlight.map((honor, hIdx) => {
                          const accent = honor.accent || 'yellow';
                          const Icon =
                            accent === 'magenta'
                              ? Sparkles
                              : accent === 'cyan'
                                ? GraduationCap
                                : Award;
                          return (
                            <div
                              key={hIdx}
                              className={`edu-honor-tile honor-${accent}`}
                            >
                              <div className="edu-honor-icon">
                                <Icon size={20} />
                              </div>
                              <div className="edu-honor-content">
                                <span className="edu-honor-label">{honor.label}</span>
                                <span className="edu-honor-value">{honor.value}</span>
                                {honor.subtext && (
                                  <span className="edu-honor-subtext">{honor.subtext}</span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Bottom Split: Coursework + Campus Leadership */}
                    <div className="edu-degree-footer">
                      {edu.coursework && (
                        <div>
                          <h4 className="edu-sub-heading">
                            <BookOpen size={14} />
                            RELEVANT COURSEWORK:
                          </h4>
                          <div className="edu-coursework-list">
                            {edu.coursework.map((course, cIdx) => (
                              <span key={cIdx} className="edu-course-chip">
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {edu.achievements && (
                        <div>
                          <h4 className="edu-sub-heading">
                            <Sparkles size={14} />
                            {edu.honorsHighlight ? 'CAMPUS LEADERSHIP:' : 'HONORS & LEADERSHIP:'}
                          </h4>
                          <ul className="edu-achievements-list">
                            {edu.achievements.map((ach, aIdx) => (
                              <li key={aIdx} className="edu-achievement-item">
                                <CheckSquare size={15} className="edu-ach-icon" />
                                <span>{ach}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

              {/* TAB 2: CERTIFICATIONS */}
              {currentTabConfig.id === 'certs' && (
                <div className="edu-certs-panel">
                  <div className="certs-header-row">
                    <h3 className="edu-section-heading">
                      <Award size={20} style={{ color: 'var(--accent-magenta)' }} />
                      VERIFIED CERTIFICATIONS
                    </h3>

                    <div className="certs-tabs-bar" role="tablist" aria-label="Certification categories">
                      {CERT_TABS.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeCertTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            className={`retro-tab certs-tab ${isActive ? 'active' : ''}`}
                            onClick={() => {
                              retroSound.playClick();
                              setActiveCertTab(tab.id);
                            }}
                            onMouseEnter={() => retroSound.playHover()}
                          >
                            <Icon size={13} />
                            <span>{tab.label}</span>
                            <span className="certs-tab-count">
                              {String(certCounts[tab.id]).padStart(2, '0')}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="certs-grid" key={activeCertTab}>
                    {activeCerts.map((cert, cIdx) => (
                      <div
                        key={`${activeCertTab}-${cert.name}-${cert.issuer}-${cIdx}`}
                        className="cert-card"
                      >
                        <div className="cert-card-info">
                          <h4 className="cert-name">{cert.name}</h4>
                          <p className="cert-issuer">
                            Issued by: <strong>{cert.issuer}</strong>
                          </p>
                        </div>

                        <div className="cert-card-meta">
                          {cert.date && (
                            <span
                              className="retro-badge"
                              style={
                                activeCertTab === 'non-academic'
                                  ? { background: 'var(--accent-cyan)', color: '#171717' }
                                  : { background: 'var(--accent-magenta)', color: '#E8E4D4' }
                              }
                            >
                              {cert.date}
                            </span>
                          )}
                          {cert.score && (
                            <span className="cert-score-tag">{cert.score}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: RESEARCH & ACADEMIC INTERESTS */}
              {currentTabConfig.id === 'research' && academicInterests && (
                <div className="edu-research-panel">
                  <div className="interests-header">
                    <h3 className="edu-section-heading">
                      <Compass size={20} style={{ color: 'var(--accent-cyan)' }} />
                      RESEARCH &amp; ACADEMIC INTERESTS
                    </h3>
                    <span className="retro-badge interests-status-badge">
                      GRADUATE STUDIES &amp; APPLIED R&amp;D
                    </span>
                  </div>

                  {academicInterests.summary && (
                    <p className="interests-summary">{academicInterests.summary}</p>
                  )}

                  {academicInterests.areas && academicInterests.areas.length > 0 && (
                    <div className="interests-grid">
                      {academicInterests.areas.map((area, idx) => (
                        <div key={idx} className="interest-card">
                          <span className="interest-index">0{idx + 1}</span>
                          <h4 className="interest-card-title">{area.title}</h4>
                          <p className="interest-card-desc">{area.description}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .edu-shell {
          max-width: 1000px;
          margin: 0 auto;
        }

        /* Attached OS Tab Strip */
        .edu-main-tabs {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0.65rem;
          margin-bottom: -3px;
          position: relative;
          z-index: 2;
        }

        .edu-main-tab {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.72rem 1rem;
          background: var(--bg-card-secondary);
          color: var(--text-secondary);
          border: var(--border-width) solid var(--border-color);
          font-family: var(--font-pixel);
          font-size: 0.58rem;
          font-weight: 700;
          letter-spacing: 0.03em;
          transition: background-color var(--transition-fast), color var(--transition-fast), transform var(--transition-fast);
        }

        .edu-main-tab:hover:not(.is-active) {
          background: var(--bg-card);
          color: var(--text-primary);
          transform: translateY(-2px);
        }

        .edu-main-tab.is-active {
          color: #171717;
          border-bottom-color: var(--bg-card);
          transform: translateY(0);
        }

        .edu-main-tab.is-active.accent-yellow {
          background: var(--accent-yellow);
        }

        .edu-main-tab.is-active.accent-magenta {
          background: var(--accent-magenta);
          color: #E8E4D4;
        }

        .edu-main-tab.is-active.accent-cyan {
          background: var(--accent-cyan);
        }

        .edu-tab-file {
          display: none;
        }

        .edu-main-window:hover {
          transform: none;
          box-shadow: 5px 5px 0px var(--border-color);
        }

        .edu-window-meta {
          font-family: var(--font-pixel);
          font-size: 0.52rem;
          color: var(--text-header);
          opacity: 0.8;
        }

        .edu-panel-body {
          padding: 1.75rem;
          animation: eduTabFade 0.16s ease-out;
        }

        @keyframes eduTabFade {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Degree Tab */
        .edu-degree-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 0.85rem;
          margin-bottom: 0.85rem;
        }

        .edu-degree-title {
          font-size: 1.35rem;
          font-weight: 800;
          font-family: var(--font-heading);
          color: var(--text-primary);
          margin-bottom: 0.35rem;
        }

        .edu-institution-badge {
          display: inline-block;
          background: var(--accent-yellow);
          color: #171717;
          font-weight: 700;
          font-size: 0.85rem;
          padding: 0.22rem 0.6rem;
          border: var(--border-width) solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
        }

        .edu-degree-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          align-items: center;
        }

        .edu-gpa-badge {
          background: var(--accent-cyan);
          color: #171717;
        }

        .edu-location-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.85rem;
          color: var(--text-muted);
          font-size: 0.9rem;
          flex-wrap: wrap;
        }

        .edu-thesis-box {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
          flex-wrap: wrap;
          padding: 0.65rem 0.85rem;
          margin-bottom: 1.25rem;
          background: var(--bg-secondary);
          border: 2px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          font-size: 0.88rem;
        }

        .edu-thesis-label {
          font-family: var(--font-pixel);
          font-size: 0.52rem;
          font-weight: 700;
          color: #171717;
          background: var(--accent-yellow);
          padding: 0.14rem 0.4rem;
          border: 1.5px solid var(--border-color);
        }

        .edu-thesis-title {
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.4;
        }

        .edu-honors-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.9rem;
          margin-bottom: 1.35rem;
        }

        .edu-honor-tile {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.85rem 0.95rem;
          border: var(--border-width) solid var(--border-color);
          box-shadow: 4px 4px 0px var(--border-color);
        }

        .edu-honor-tile.honor-yellow {
          background: var(--accent-yellow);
          color: #171717;
        }

        .edu-honor-tile.honor-magenta {
          background: var(--accent-magenta);
          color: #E8E4D4;
        }

        .edu-honor-tile.honor-cyan {
          background: var(--accent-cyan);
          color: #171717;
        }

        .edu-honor-icon {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          background: var(--bg-card);
          color: var(--text-primary);
          border: 2px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
        }

        .edu-honor-content {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .edu-honor-label {
          font-family: var(--font-pixel);
          font-size: 0.48rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          opacity: 0.9;
          margin-bottom: 0.15rem;
        }

        .edu-honor-value {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 900;
          line-height: 1.15;
        }

        .edu-honor-subtext {
          font-size: 0.74rem;
          font-weight: 700;
          margin-top: 0.15rem;
          opacity: 0.92;
        }

        .edu-degree-footer {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          gap: 1.25rem;
          padding-top: 1.1rem;
          border-top: 2px dashed var(--border-color);
        }

        .edu-sub-heading {
          font-size: 0.82rem;
          font-weight: 800;
          letter-spacing: 0.05em;
          color: var(--text-primary);
          margin-bottom: 0.55rem;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .edu-coursework-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }

        .edu-course-chip {
          font-size: 0.78rem;
          font-weight: 600;
          padding: 0.22rem 0.55rem;
          background: var(--bg-tertiary);
          border: 1.5px solid var(--border-color);
        }

        .edu-achievements-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }

        .edu-achievement-item {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.45;
        }

        .edu-ach-icon {
          margin-top: 2px;
          flex-shrink: 0;
          color: var(--accent-primary);
        }

        /* Certifications Tab */
        .edu-section-heading {
          font-size: 1.2rem;
          font-weight: 800;
          font-family: var(--font-heading);
          color: var(--text-primary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .certs-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 1.25rem;
        }

        .certs-tabs-bar {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          flex-wrap: wrap;
        }

        .certs-tab {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.45rem 0.75rem;
          font-size: 0.56rem;
          line-height: 1.4;
        }

        .certs-tab svg {
          flex-shrink: 0;
        }

        .certs-tab-count {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          padding: 0.1rem 0.35rem;
          font-size: 0.52rem;
          background: var(--bg-card-secondary);
          color: var(--text-primary);
          border: 1.5px solid var(--border-color);
        }

        .certs-tab.active .certs-tab-count {
          background: #171717;
          color: var(--accent-yellow);
          border-color: #171717;
        }

        .certs-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.85rem;
          animation: eduTabFade 0.16s ease-out;
        }

        .cert-card {
          padding: 0.9rem 1rem;
          background: var(--bg-secondary);
          border: var(--border-width) solid var(--border-color);
          box-shadow: 3px 3px 0px var(--shadow-color);
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 0.85rem;
        }

        .cert-card-info {
          flex: 1;
          min-width: 0;
        }

        .cert-name {
          font-size: 0.92rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.2rem;
          line-height: 1.3;
        }

        .cert-issuer {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin: 0;
        }

        .cert-card-meta {
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.35rem;
        }

        .cert-score-tag {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          font-weight: 700;
          color: #171717;
          background: var(--accent-yellow);
          padding: 0.14rem 0.42rem;
          border: 1.5px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          white-space: nowrap;
        }

        /* Research Tab */
        .interests-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 0.85rem;
        }

        .interests-status-badge {
          background: var(--accent-yellow);
          color: #171717;
        }

        .interests-summary {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 1.25rem;
          max-width: 820px;
        }

        .interests-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.9rem;
        }

        .interest-card {
          padding: 1.05rem 1.15rem;
          background: var(--bg-secondary);
          border: var(--border-width) solid var(--border-color);
          box-shadow: 3px 3px 0px var(--border-color);
        }

        .interest-index {
          display: inline-block;
          font-family: var(--font-pixel);
          font-size: 0.52rem;
          font-weight: 700;
          background: var(--accent-cyan);
          color: #171717;
          padding: 0.12rem 0.4rem;
          border: 1.5px solid var(--border-color);
          margin-bottom: 0.55rem;
        }

        .interest-card-title {
          font-size: 0.98rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 0.3rem;
          text-transform: uppercase;
        }

        .interest-card-desc {
          font-size: 0.86rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin: 0;
        }

        @media (prefers-reduced-motion: reduce) {
          .edu-panel-body,
          .certs-grid {
            animation: none;
          }
        }

        @media (max-width: 860px) {
          .edu-honors-grid {
            grid-template-columns: 1fr;
          }
          .edu-degree-footer,
          .certs-grid,
          .interests-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .edu-main-tabs {
            gap: 0.4rem;
          }
          .edu-main-tab {
            padding: 0.65rem 0.5rem;
            flex-direction: column;
            gap: 0.3rem;
            font-size: 0.46rem;
          }
          .edu-tab-label {
            display: none;
          }
          .edu-tab-file {
            display: inline;
          }
          .edu-panel-body {
            padding: 1.25rem;
          }
          .certs-header-row {
            flex-direction: column;
            align-items: stretch;
          }
          .certs-tabs-bar {
            width: 100%;
          }
          .certs-tab {
            flex: 1;
          }
        }

        @media (max-width: 520px) {
          .cert-card {
            flex-direction: column;
            align-items: flex-start;
          }
          .cert-card-meta {
            align-items: flex-start;
          }
        }
      `}</style>
    </section>
  );
}
