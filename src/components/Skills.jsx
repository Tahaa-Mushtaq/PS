import React from 'react';
import { Cpu, Layout, Server, Wrench, CheckSquare } from 'lucide-react';

export default function Skills({ skillCategories }) {
  return (
    <section id="skills" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Cpu size={14} />
            <span>02. SKILLS MATRIX</span>
          </div>
          <h2 className="section-title">
            TECH STACK & <span className="gradient-text">TOOLS</span>
          </h2>
          <p className="section-subtitle">
            A breakdown of my technical capabilities, languages, and frameworks.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div className="skills-categories-grid">
          {skillCategories.map((category) => (
            <div key={category.id} className="retro-window category-window">
              <div className="retro-window-header">
                <div className="retro-window-dots">
                  <span className="retro-dot dot-red"></span>
                  <span className="retro-dot dot-yellow"></span>
                  <span className="retro-dot dot-green"></span>
                </div>
                <span className="retro-window-title">{category.id.toUpperCase()}_DIR</span>
              </div>

              <div className="category-window-body">
                <div className="category-card-title-row">
                  {category.id === 'ai-data' && <Cpu size={22} className="cat-icon" />}
                  {category.id === 'frontend' && <Layout size={22} className="cat-icon" />}
                  {category.id === 'backend' && <Server size={22} className="cat-icon" />}
                  {category.id === 'tools' && <Wrench size={22} className="cat-icon" />}
                  <h3 className="cat-title">{category.title}</h3>
                </div>

                <div className="skills-list">
                  {category.skills.map((skill, idx) => (
                    <div key={idx} className="skill-item">
                      <div className="skill-info">
                        <CheckSquare size={16} className="skill-check-icon" />
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <span className={`skill-level-badge level-${skill.level.toLowerCase()}`}>
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skills-categories-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2rem;
        }

        .category-window-body {
          padding: 1.75rem;
        }

        .category-card-title-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding-bottom: 1rem;
          border-bottom: 2px dashed var(--border-color);
          margin-bottom: 1.25rem;
        }

        .cat-icon {
          color: var(--text-primary);
        }

        .cat-title {
          font-size: 1.2rem;
          font-weight: 800;
          text-transform: uppercase;
        }

        .skills-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .skill-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.7rem 0.9rem;
          border-radius: 0px;
          background: var(--bg-card-secondary);
          border: 2px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          transition: transform var(--transition-fast);
        }

        .skill-item:hover {
          transform: translateX(4px);
        }

        .skill-info {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .skill-check-icon {
          color: var(--text-primary);
        }

        .skill-name {
          font-weight: 700;
          font-size: 0.95rem;
        }

        .skill-level-badge {
          font-family: var(--font-pixel);
          font-size: 0.58rem;
          font-weight: 700;
          padding: 0.2rem 0.45rem;
          border-radius: 0px;
          border: 1.5px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .level-expert {
          background: var(--accent-magenta);
          color: #E8E4D4;
        }

        .level-advanced,
        .level-proficient {
          background: var(--accent-cyan);
          color: #171717;
        }

        .level-intermediate {
          background: var(--accent-yellow);
          color: #171717;
        }
      `}</style>
    </section>
  );
}
