import React, { useState } from 'react';
import { Briefcase, Users, Calendar, MapPin, CheckSquare } from 'lucide-react';
import { retroSound } from '../utils/soundEffects';

const TIMELINE_TABS = [
  {
    id: 'work',
    label: 'WORK EXPERIENCE',
    filePrefix: 'WORK_LOG',
    icon: Briefcase
  },
  {
    id: 'leadership',
    label: 'LEADERSHIP, CO-CURRICULAR & VOLUNTEERING',
    filePrefix: 'LEAD_LOG',
    icon: Users
  }
];

export default function Experience({ experiences }) {
  const [activeTab, setActiveTab] = useState('work');

  const workExperiences = experiences.filter((exp) => (exp.category || 'work') === 'work');
  const leadershipExperiences = experiences.filter((exp) => exp.category === 'leadership');

  const tabCounts = {
    work: workExperiences.length,
    leadership: leadershipExperiences.length
  };

  const activeExperiences = activeTab === 'work' ? workExperiences : leadershipExperiences;
  const activeTabConfig = TIMELINE_TABS.find((t) => t.id === activeTab) || TIMELINE_TABS[0];

  return (
    <section id="experience" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Briefcase size={14} />
            <span>04. EXPERIENCE & LEADERSHIP</span>
          </div>
          <h2 className="section-title">
            CAREER <span className="gradient-text">TIMELINE</span>
          </h2>
          <p className="section-subtitle">
            A timeline of my work experience alongside leadership, co-curricular, and volunteering roles.
          </p>
        </div>

        {/* Retro Category Tabs */}
        <div className="experience-tabs-bar" role="tablist" aria-label="Career timeline categories">
          {TIMELINE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                className={`retro-tab experience-tab ${isActive ? 'active' : ''}`}
                onClick={() => {
                  retroSound.playClick();
                  setActiveTab(tab.id);
                }}
                onMouseEnter={() => retroSound.playHover()}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
                <span className="experience-tab-count">
                  {String(tabCounts[tab.id]).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Timeline Component */}
        <div className="timeline-wrapper" role="tabpanel">
          {activeExperiences.length > 0 && <div className="timeline-line"></div>}

          {activeExperiences.map((exp, idx) => {
            const paddedIdx = String(idx + 1).padStart(2, '0');
            return (
              <div key={`${activeTab}-${exp.company}-${exp.role}-${idx}`} className="timeline-item">
                {/* Timeline Marker Square */}
                <div className={`timeline-marker-box ${activeTab === 'leadership' ? 'marker-leadership' : ''}`}>
                  <span>{paddedIdx}</span>
                </div>

                {/* Timeline Window Card Content */}
                <div className="retro-window timeline-window">
                  <div className="retro-window-header">
                    <div className="retro-window-dots">
                      <span className="retro-dot dot-red"></span>
                      <span className="retro-dot dot-yellow"></span>
                      <span className="retro-dot dot-green"></span>
                    </div>
                    <span className="retro-window-title">
                      {activeTabConfig.filePrefix}_{paddedIdx}.SYS
                    </span>
                  </div>

                  <div className="timeline-window-body">
                    <div className="timeline-header">
                      <div className="timeline-title-group">
                        <h3 className="role-title">{exp.role.toUpperCase()}</h3>
                        <div className="company-badge">{exp.company}</div>
                      </div>

                      <div className="timeline-meta">
                        {exp.period && (
                          <span className="retro-badge meta-item">
                            <Calendar size={13} />
                            <span>{exp.period}</span>
                          </span>
                        )}
                        {exp.location && (
                          <span className="retro-badge meta-item">
                            <MapPin size={13} />
                            <span>{exp.location}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="role-description">{exp.description}</p>

                    {/* Achievements List */}
                    {exp.achievements && (
                      <ul className="achievements-list">
                        {exp.achievements.map((ach, aIdx) => (
                          <li key={aIdx} className="achievement-item">
                            <CheckSquare size={16} className="ach-icon" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .experience-tabs-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.85rem;
          margin-bottom: 2.5rem;
          flex-wrap: wrap;
        }

        .experience-tab {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          padding: 0.6rem 1rem;
          line-height: 1.5;
          max-width: 100%;
          text-align: center;
        }

        .experience-tab svg {
          flex-shrink: 0;
        }

        .experience-tab-count {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          padding: 0.12rem 0.4rem;
          font-size: 0.58rem;
          background: var(--bg-card-secondary);
          color: var(--text-primary);
          border: 1.5px solid var(--border-color);
        }

        .experience-tab.active .experience-tab-count {
          background: #171717;
          color: var(--accent-yellow);
          border-color: #171717;
        }

        .timeline-wrapper {
          position: relative;
          max-width: 900px;
          margin: 0 auto;
          padding: 1.5rem 0;
        }

        .timeline-line {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 22px;
          width: var(--border-width);
          background: var(--border-color);
        }

        .timeline-item {
          position: relative;
          padding-left: 65px;
          margin-bottom: 2.5rem;
        }

        .timeline-item:last-child {
          margin-bottom: 0;
        }

        .timeline-marker-box {
          position: absolute;
          left: 4px;
          top: 14px;
          width: 36px;
          height: 36px;
          border-radius: 0px;
          background: var(--accent-yellow);
          border: var(--border-width) solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-pixel);
          font-weight: 700;
          font-size: 0.65rem;
          color: #171717;
          z-index: 2;
        }

        .timeline-marker-box.marker-leadership {
          background: var(--accent-cyan);
        }

        .timeline-window {
          display: flex;
          flex-direction: column;
        }

        .timeline-window-body {
          padding: 1.75rem;
        }

        .timeline-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 1.25rem;
          gap: 1rem;
        }

        .timeline-title-group {
          flex: 1;
          min-width: 0;
        }

        .role-title {
          font-size: 1.35rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }

        .company-badge {
          display: inline-block;
          font-family: var(--font-pixel);
          font-size: 0.6rem;
          font-weight: 700;
          color: #E8E4D4;
          background: var(--accent-magenta);
          padding: 0.15rem 0.5rem;
          border-radius: 0px;
          border: 1.5px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          margin-top: 0.25rem;
          letter-spacing: 0.04em;
        }

        .timeline-meta {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 0.5rem;
          flex-wrap: wrap;
          flex-shrink: 0;
        }

        .meta-item {
          background: var(--bg-card-secondary);
        }

        .role-description {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 1.25rem;
        }

        .achievements-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          padding-top: 1rem;
          border-top: 2px dashed var(--border-color);
        }

        .achievement-item {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .ach-icon {
          color: var(--text-primary);
          margin-top: 0.15rem;
          flex-shrink: 0;
        }

        @media (max-width: 768px) {
          .timeline-header {
            flex-direction: column;
          }
          .timeline-meta {
            justify-content: flex-start;
          }
          .experience-tabs-bar {
            flex-direction: column;
            align-items: stretch;
          }
          .experience-tab {
            width: 100%;
            font-size: 0.6rem;
          }
          .timeline-line {
            left: 14px;
          }
          .timeline-item {
            padding-left: 50px;
          }
          .timeline-marker-box {
            left: -2px;
            width: 32px;
            height: 32px;
            font-size: 0.75rem;
          }
        }
      `}</style>
    </section>
  );
}
