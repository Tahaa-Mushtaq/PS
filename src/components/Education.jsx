import React, { useState } from 'react';
import { GraduationCap, Award, BookOpen, Calendar, MapPin, CheckSquare, Sparkles, Trophy, Compass } from 'lucide-react';
import { retroSound } from '../utils/soundEffects';

const CERT_TABS = [
  {
    id: 'academic',
    label: 'ACADEMIC',
    windowTitle: 'CERTS_ACADEMIC.SYS',
    icon: BookOpen
  },
  {
    id: 'non-academic',
    label: 'NON-ACADEMIC',
    windowTitle: 'CERTS_NON_ACAD.SYS',
    icon: Trophy
  }
];

export default function Education({ education, certifications = [], academicInterests }) {
  const [activeCertTab, setActiveCertTab] = useState('academic');

  const academicCerts = certifications.filter((cert) => (cert.category || 'academic') === 'academic');
  const nonAcademicCerts = certifications.filter((cert) => cert.category === 'non-academic');

  const certCounts = {
    academic: academicCerts.length,
    'non-academic': nonAcademicCerts.length
  };

  const activeCerts = activeCertTab === 'academic' ? academicCerts : nonAcademicCerts;
  const activeCertTabConfig = CERT_TABS.find((t) => t.id === activeCertTab) || CERT_TABS[0];

  return (
    <section id="education" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <GraduationCap size={14} />
            <span>05. EDUCATION & CREDENTIALS</span>
          </div>
          <h2 className="section-title">
            ACADEMIC <span className="gradient-text">BACKGROUND</span>
          </h2>
          <p className="section-subtitle">
            Formal computer science education, verified credentials, academic achievements, and research interests.
          </p>
        </div>

        {/* Education Main Grid */}
        <div className="education-grid grid-2" style={{ marginBottom: '2.5rem' }}>
          {education.map((edu, idx) => (
            <div key={idx} className="retro-window education-window">
              <div className="retro-window-header">
                <div className="retro-window-dots">
                  <span className="retro-dot dot-red"></span>
                  <span className="retro-dot dot-yellow"></span>
                  <span className="retro-dot dot-green"></span>
                </div>
                <span className="retro-window-title">DEGREE_0{idx + 1}.EDU</span>
              </div>

              <div className="education-window-body" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: '800', fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                      {edu.degree.toUpperCase()}
                    </h3>
                    <div style={{ display: 'inline-block', background: 'var(--accent-yellow)', color: '#171717', fontWeight: '700', fontSize: '0.85rem', padding: '0.25rem 0.6rem', border: 'var(--border-width) solid var(--border-color)', boxShadow: '2px 2px 00px var(--shadow-color)' }}>
                      {edu.institution}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                    <span className="retro-badge">
                      <Calendar size={13} style={{ marginRight: '4px' }} />
                      <span>{edu.period}</span>
                    </span>
                    {edu.gpa && (
                      <span className="retro-badge" style={{ background: 'var(--accent-cyan)', color: '#171717' }}>
                        <span>GPA: {edu.gpa}</span>
                      </span>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--text-muted)', fontSize: '0.9rem', flexWrap: 'wrap' }}>
                  <MapPin size={14} />
                  <span>{edu.location}</span>
                  {edu.specialization && (
                    <span className="edu-meta-divider">• Specialising in <strong>{edu.specialization}</strong></span>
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
                          className={`edu-honor-tile honor-${accent} ${honor.fullWidth ? 'honor-full-width' : ''}`}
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

                {/* Coursework Tags */}
                {edu.coursework && (
                  <div style={{ marginBottom: '1.25rem' }}>
                    <h4 style={{ fontSize: '0.85rem', fontWeight: '800', letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <BookOpen size={14} />
                      RELEVANT COURSEWORK:
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {edu.coursework.map((course, cIdx) => (
                        <span
                          key={cIdx}
                          style={{
                            fontSize: '0.78rem',
                            fontWeight: '600',
                            padding: '0.2rem 0.5rem',
                            background: 'var(--bg-tertiary)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '2px'
                          }}
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Achievements */}
                {edu.achievements && (
                  <div>
                    <h4 style={{ fontSize: '0.85rem', fontWeight: '800', letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Sparkles size={14} />
                      {edu.honorsHighlight ? 'CAMPUS LEADERSHIP:' : 'HONORS & LEADERSHIP:'}
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {edu.achievements.map((ach, aIdx) => (
                        <li key={aIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                          <CheckSquare size={15} style={{ marginTop: '2px', flexShrink: 0, color: 'var(--accent-primary)' }} />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Certifications Window */}
          {certifications && certifications.length > 0 && (
            <div className="retro-window certs-window">
              <div className="retro-window-header">
                <div className="retro-window-dots">
                  <span className="retro-dot dot-red"></span>
                  <span className="retro-dot dot-yellow"></span>
                  <span className="retro-dot dot-green"></span>
                </div>
                <span className="retro-window-title">{activeCertTabConfig.windowTitle}</span>
              </div>

              <div className="certs-window-body" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800', fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Award size={20} style={{ color: 'var(--accent-magenta)' }} />
                  VERIFIED CERTIFICATIONS
                </h3>

                {/* Retro Category Tabs */}
                <div className="certs-tabs-bar" role="tablist" aria-label="Certification categories">
                  {CERT_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeCertTab === tab.id;
                    return (
                      <button
                        key={tab.id}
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

                <div role="tabpanel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {activeCerts.map((cert, cIdx) => (
                    <div
                      key={`${activeCertTab}-${cert.name}-${cert.issuer}-${cIdx}`}
                      className="cert-card"
                    >
                      <div className="cert-card-info">
                        <h4 style={{ fontSize: '0.98rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                          {cert.name}
                        </h4>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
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
                          <span className="cert-score-tag">
                            {cert.score}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Research & Academic Interests Window */}
        {academicInterests && (
          <div className="retro-window interests-window">
            <div className="retro-window-header">
              <div className="retro-window-dots">
                <span className="retro-dot dot-red"></span>
                <span className="retro-dot dot-yellow"></span>
                <span className="retro-dot dot-green"></span>
              </div>
              <span className="retro-window-title">RESEARCH_INTERESTS.SYS</span>
            </div>

            <div className="interests-window-body">
              <div className="interests-header">
                <h3 className="interests-title">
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

              {academicInterests.highlights && academicInterests.highlights.length > 0 && (
                <div className="interests-highlights">
                  {academicInterests.highlights.map((item, idx) => (
                    <span key={idx} className="retro-badge interest-highlight-badge">
                      <CheckSquare size={12} />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <style>{`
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
          font-size: 0.86rem;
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
          grid-template-columns: repeat(2, 1fr);
          gap: 0.9rem;
          margin-bottom: 1.5rem;
        }

        .edu-honor-tile {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          padding: 0.9rem 1rem;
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

        .edu-honor-tile.honor-full-width {
          grid-column: 1 / -1;
        }

        .edu-honor-icon {
          width: 38px;
          height: 38px;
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
          font-size: 0.5rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          opacity: 0.9;
          margin-bottom: 0.15rem;
        }

        .edu-honor-value {
          font-family: var(--font-heading);
          font-size: 1.35rem;
          font-weight: 900;
          line-height: 1.1;
        }

        .edu-honor-subtext {
          font-size: 0.76rem;
          font-weight: 700;
          margin-top: 0.18rem;
          opacity: 0.92;
        }

        .interests-window-body {
          padding: 1.75rem;
        }

        .interests-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 1rem;
        }

        .interests-title {
          font-size: 1.2rem;
          font-weight: 800;
          font-family: var(--font-heading);
          color: var(--text-primary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .interests-status-badge {
          background: var(--accent-yellow);
          color: #171717;
        }

        .interests-summary {
          font-size: 0.98rem;
          color: var(--text-secondary);
          line-height: 1.65;
          margin-bottom: 1.5rem;
          max-width: 820px;
        }

        .interests-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        .interest-card {
          position: relative;
          padding: 1.15rem 1.25rem;
          background: var(--bg-secondary);
          border: var(--border-width) solid var(--border-color);
          box-shadow: 3px 3px 0px var(--border-color);
        }

        .interest-index {
          display: inline-block;
          font-family: var(--font-pixel);
          font-size: 0.55rem;
          font-weight: 700;
          background: var(--accent-cyan);
          color: #171717;
          padding: 0.12rem 0.4rem;
          border: 1.5px solid var(--border-color);
          margin-bottom: 0.65rem;
        }

        .interest-card-title {
          font-size: 1rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 0.35rem;
          text-transform: uppercase;
        }

        .interest-card-desc {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.55;
          margin: 0;
        }

        .interests-highlights {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          padding-top: 1.1rem;
          border-top: 2px dashed var(--border-color);
        }

        .interest-highlight-badge {
          background: var(--bg-card-secondary);
        }

        .cert-card {
          padding: 1rem;
          background: var(--bg-secondary);
          border: var(--border-width) solid var(--border-color);
          box-shadow: 3px 3px 0px var(--shadow-color);
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
        }

        .cert-card-info {
          flex: 1;
          min-width: 0;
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
          font-size: 0.72rem;
          font-weight: 700;
          color: #171717;
          background: var(--accent-yellow);
          padding: 0.16rem 0.45rem;
          border: 1.5px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          white-space: nowrap;
        }

        .certs-tabs-bar {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          margin-bottom: 1.25rem;
          flex-wrap: wrap;
        }

        .certs-tab {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.5rem 0.8rem;
          font-size: 0.6rem;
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
          font-size: 0.55rem;
          background: var(--bg-card-secondary);
          color: var(--text-primary);
          border: 1.5px solid var(--border-color);
        }

        .certs-tab.active .certs-tab-count {
          background: #171717;
          color: var(--accent-yellow);
          border-color: #171717;
        }

        @media (max-width: 768px) {
          .edu-honors-grid {
            grid-template-columns: 1fr;
          }
          .interests-grid {
            grid-template-columns: 1fr;
          }
          .certs-tabs-bar {
            flex-direction: column;
            align-items: stretch;
          }
          .certs-tab {
            width: 100%;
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
