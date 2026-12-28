import React, { useState } from 'react';
import { Cpu, Server, Wrench, GitFork, Sparkles } from 'lucide-react';
import { retroSound } from '../utils/soundEffects';

const BRANCH_META = {
  'ai-data': {
    short: 'AI, NLP & DATA',
    color: 'var(--accent-yellow)',
    text: '#171717',
    icon: Cpu
  },
  backend: {
    short: 'BACKEND & DEV',
    color: 'var(--accent-cyan)',
    text: '#171717',
    icon: Server
  },
  tools: {
    short: 'TOOLS & VIZ',
    color: 'var(--accent-magenta)',
    text: '#E8E4D4',
    icon: Wrench
  }
};

function shortenSkill(name) {
  return name
    .replace('Large Language Models (LLMs)', 'LLMs')
    .replace('Retrieval-Augmented Generation (RAG)', 'RAG')
    .replace('BM25 Retrieval & Document Parsing', 'BM25 & Doc Parsing')
    .replace('Natural Language Processing (NLP)', 'NLP')
    .replace('Sentiment Analysis & Summarization', 'Sentiment & Summary')
    .replace('Exploratory & Statistical Analysis (EDA)', 'EDA & Statistics')
    .replace('Pandas, NumPy & Scikit-Learn', 'Pandas / NumPy / Sklearn')
    .replace('React & JavaScript Frameworks', 'React & JS')
    .replace('R & Statistical Computing', 'R & Stats')
    .replace('OpenAI API Integration', 'OpenAI API')
    .replace('Git & GitHub Version Control', 'Git & GitHub')
    .replace('Power BI & Dashboarding', 'Power BI')
    .replace('Google & Bing RSS Feeds', 'Google / Bing RSS')
    .replace('Google Workspace & Microsoft Office', 'Workspace & Office');
}

export default function Skills({ skillCategories = [] }) {
  const aiCat = skillCategories.find((c) => c.id === 'ai-data');
  const backendCat = skillCategories.find((c) => c.id === 'backend');
  const toolsCat = skillCategories.find((c) => c.id === 'tools');

  const [selected, setSelected] = useState(() => ({
    type: 'branch',
    branchId: 'ai-data',
    skill: null
  }));

  const activeBranchId = selected.type === 'root' ? null : selected.branchId;
  const activeMeta = activeBranchId ? BRANCH_META[activeBranchId] : null;
  const activeCategory = activeBranchId
    ? skillCategories.find((c) => c.id === activeBranchId)
    : null;

  const isBranchActive = (id) => selected.type === 'root' || selected.branchId === id;
  const isSkillActive = (branchId, skillName) => {
    if (selected.type === 'root') return true;
    if (selected.type === 'branch') return selected.branchId === branchId;
    return selected.branchId === branchId && selected.skill?.name === skillName;
  };

  const selectRoot = () => {
    retroSound.playClick();
    setSelected({ type: 'root', branchId: null, skill: null });
  };

  const selectBranch = (branchId) => {
    retroSound.playClick();
    setSelected({ type: 'branch', branchId, skill: null });
  };

  const selectSkill = (branchId, skill) => {
    retroSound.playClick();
    setSelected({ type: 'skill', branchId, skill });
  };

  const renderSideBranch = (cat, side) => {
    if (!cat) return null;
    const meta = BRANCH_META[cat.id];
    const Icon = meta.icon;
    const branchOn = isBranchActive(cat.id);

    return (
      <div className={`tree-side-branch branch-${side} ${branchOn ? 'is-on' : 'is-dim'}`}>
        <div className="tree-leaves-col">
          {cat.skills.map((skill) => {
            const on = isSkillActive(cat.id, skill.name);
            const isSel = selected.type === 'skill' && selected.skill?.name === skill.name;
            return (
              <div key={skill.name} className={`tree-leaf-row ${on ? 'wire-on' : 'wire-dim'}`}>
                <button
                  type="button"
                  className={`tree-leaf-node ${isSel ? 'is-selected' : ''} ${on ? 'is-on' : 'is-dim'}`}
                  style={{ '--node-color': meta.color, '--node-text': meta.text }}
                  onClick={() => selectSkill(cat.id, skill)}
                  onMouseEnter={() => retroSound.playHover()}
                  aria-pressed={isSel}
                >
                  <span className="tree-leaf-label">{shortenSkill(skill.name)}</span>
                </button>
              </div>
            );
          })}
        </div>

        <div
          className={`tree-hub-connector ${branchOn ? 'wire-on' : 'wire-dim'}`}
          style={{ '--wire-color': meta.color }}
          aria-hidden="true"
        />

        <button
          type="button"
          className={`tree-branch-hub ${selected.type === 'branch' && selected.branchId === cat.id ? 'is-selected' : ''}`}
          style={{ background: meta.color, color: meta.text }}
          onClick={() => selectBranch(cat.id)}
          onMouseEnter={() => retroSound.playHover()}
          aria-pressed={selected.type === 'branch' && selected.branchId === cat.id}
        >
          <Icon size={15} />
          <span className="tree-branch-title">{meta.short}</span>
        </button>
      </div>
    );
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <GitFork size={14} />
            <span>02. SKILLS TECH-TREE</span>
          </div>
          <h2 className="section-title">
            TECH STACK &amp; <span className="gradient-text">TREE</span>
          </h2>
          <p className="section-subtitle">
            My skills mapped as a retro circuit tree — click any branch or skill node to inspect it.
          </p>
        </div>

        {/* Compact Legend */}
        <div className="tree-legend-bar">
          <span className="tree-legend-item">
            <span className="tree-legend-swatch swatch-yellow" /> AI, NLP &amp; DATA
          </span>
          <span className="tree-legend-item">
            <span className="tree-legend-swatch swatch-cyan" /> BACKEND &amp; DEV
          </span>
          <span className="tree-legend-item">
            <span className="tree-legend-swatch swatch-magenta" /> TOOLS &amp; VIZ
          </span>
        </div>

        {/* Retro Tech-Tree Window */}
        <div className="retro-window tree-window">
          <div className="retro-window-header">
            <div className="retro-window-dots">
              <span className="retro-dot dot-red"></span>
              <span className="retro-dot dot-yellow"></span>
              <span className="retro-dot dot-green"></span>
            </div>
            <span className="retro-window-title">TECH_TREE.MAP</span>
          </div>

          <div className="tree-board">
            {/* Desktop Circuit Layout */}
            <div className="tree-desktop-layout">
              <div className="tree-top-row">
                {renderSideBranch(aiCat, 'left')}

                <div className={`tree-root-col ${isBranchActive('tools') ? 'tools-stem-on' : ''}`}>
                  <div
                    className={`tree-root-wire wire-left ${isBranchActive('ai-data') ? 'wire-on' : 'wire-dim'}`}
                    style={{ '--wire-color': BRANCH_META['ai-data'].color }}
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    className={`tree-root-hub ${selected.type === 'root' ? 'is-selected' : ''}`}
                    onClick={selectRoot}
                    onMouseEnter={() => retroSound.playHover()}
                    aria-pressed={selected.type === 'root'}
                  >
                    <Sparkles size={16} />
                    <span className="tree-root-title">CORE STACK</span>
                  </button>
                  <div
                    className={`tree-root-wire wire-right ${isBranchActive('backend') ? 'wire-on' : 'wire-dim'}`}
                    style={{ '--wire-color': BRANCH_META.backend.color }}
                    aria-hidden="true"
                  />
                </div>

                {renderSideBranch(backendCat, 'right')}
              </div>

              {/* Bottom Branch: Tools & Viz */}
              {toolsCat && (() => {
                const meta = BRANCH_META.tools;
                const Icon = meta.icon;
                const branchOn = isBranchActive('tools');
                return (
                  <div className={`tree-bottom-branch ${branchOn ? 'is-on' : 'is-dim'}`}>
                    <div
                      className={`tree-vertical-stem ${branchOn ? 'wire-on' : 'wire-dim'}`}
                      style={{ '--wire-color': meta.color }}
                      aria-hidden="true"
                    />
                    <button
                      type="button"
                      className={`tree-branch-hub ${selected.type === 'branch' && selected.branchId === 'tools' ? 'is-selected' : ''}`}
                      style={{ background: meta.color, color: meta.text }}
                      onClick={() => selectBranch('tools')}
                      onMouseEnter={() => retroSound.playHover()}
                      aria-pressed={selected.type === 'branch' && selected.branchId === 'tools'}
                    >
                      <Icon size={15} />
                      <span className="tree-branch-title">{meta.short}</span>
                    </button>
                    <div
                      className={`tree-vertical-stem short ${branchOn ? 'wire-on' : 'wire-dim'}`}
                      style={{ '--wire-color': meta.color }}
                      aria-hidden="true"
                    />
                    <div
                      className={`tree-bottom-bus ${branchOn ? 'wire-on' : 'wire-dim'}`}
                      style={{ '--wire-color': meta.color }}
                      aria-hidden="true"
                    />
                    <div className="tree-bottom-leaves">
                      {toolsCat.skills.map((skill) => {
                        const on = isSkillActive('tools', skill.name);
                        const isSel = selected.type === 'skill' && selected.skill?.name === skill.name;
                        return (
                          <button
                            key={skill.name}
                            type="button"
                            className={`tree-leaf-node bottom-leaf ${isSel ? 'is-selected' : ''} ${on ? 'is-on' : 'is-dim'}`}
                            style={{ '--node-color': meta.color, '--node-text': meta.text }}
                            onClick={() => selectSkill('tools', skill)}
                            onMouseEnter={() => retroSound.playHover()}
                            aria-pressed={isSel}
                          >
                            <span className="tree-leaf-label">{shortenSkill(skill.name)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Mobile Collapsible Tech-Tree Accordion */}
            <div className="tree-mobile-layout">
              <button
                type="button"
                className={`tree-root-hub mobile-root ${selected.type === 'root' ? 'is-selected' : ''}`}
                onClick={selectRoot}
                aria-expanded={selected.type === 'root'}
              >
                <Sparkles size={15} />
                <span className="tree-root-title">CORE STACK</span>
              </button>

              <div className="mobile-branches">
                {skillCategories.map((cat) => {
                  const meta = BRANCH_META[cat.id] || BRANCH_META.tools;
                  const Icon = meta.icon;
                  const branchOn = isBranchActive(cat.id);
                  const isOpen = selected.type === 'root' || selected.branchId === cat.id;
                  return (
                    <div
                      key={cat.id}
                      className={`mobile-branch ${branchOn ? 'is-on' : 'is-dim'}`}
                      style={{ '--wire-color': meta.color }}
                    >
                      <button
                        type="button"
                        className={`tree-branch-hub mobile-branch-hub ${selected.type === 'branch' && selected.branchId === cat.id ? 'is-selected' : ''}`}
                        style={{ background: meta.color, color: meta.text }}
                        aria-expanded={isOpen}
                        onClick={() => selectBranch(cat.id)}
                      >
                        <Icon size={14} />
                        <span className="tree-branch-title">{meta.short}</span>
                        <span className="mobile-branch-toggle" aria-hidden="true">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="mobile-leaves-rail">
                          {cat.skills.map((skill) => {
                            const on = isSkillActive(cat.id, skill.name);
                            const isSel = selected.type === 'skill' && selected.skill?.name === skill.name;
                            return (
                              <button
                                key={skill.name}
                                type="button"
                                className={`tree-leaf-node mobile-leaf ${isSel ? 'is-selected' : ''} ${on ? 'is-on' : 'is-dim'}`}
                                style={{ '--node-color': meta.color, '--node-text': meta.text }}
                                onClick={() => selectSkill(cat.id, skill)}
                                aria-pressed={isSel}
                              >
                                <span className="tree-leaf-label">{shortenSkill(skill.name)}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Readout Footer Bar */}
          <div className="tree-readout-bar" key={`${selected.type}-${selected.branchId}-${selected.skill?.name || ''}`}>
            {selected.type === 'root' && (
              <>
                <div className="readout-left">
                  <span className="readout-chip chip-root">CORE</span>
                  <span className="readout-text">
                    Showing all skills across the tech tree. Click any branch or node to focus.
                  </span>
                </div>
                <span className="readout-meta">ALL ACTIVE</span>
              </>
            )}

            {selected.type === 'branch' && activeCategory && activeMeta && (
              <>
                <div className="readout-left">
                  <span
                    className="readout-chip"
                    style={{ background: activeMeta.color, color: activeMeta.text }}
                  >
                    {activeMeta.short}
                  </span>
                  <span className="readout-text">
                    <strong>{activeCategory.title}</strong>
                  </span>
                </div>
                <button type="button" className="readout-reset" onClick={selectRoot}>
                  [SHOW ALL]
                </button>
              </>
            )}

            {selected.type === 'skill' && selected.skill && activeMeta && (
              <>
                <div className="readout-left">
                  <span
                    className="readout-chip"
                    style={{ background: activeMeta.color, color: activeMeta.text }}
                  >
                    {activeMeta.short}
                  </span>
                  <span className="readout-text">
                    <strong>{selected.skill.name}</strong>
                  </span>
                </div>
                <button type="button" className="readout-reset" onClick={selectRoot}>
                  [SHOW ALL]
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .tree-legend-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem 1.2rem;
          flex-wrap: wrap;
          margin-bottom: 1.5rem;
          font-family: var(--font-pixel);
          font-size: 0.52rem;
          font-weight: 700;
          color: var(--text-secondary);
        }

        .tree-legend-item {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }

        .tree-legend-swatch {
          width: 11px;
          height: 11px;
          border: 1.5px solid var(--border-color);
        }

        .swatch-yellow { background: var(--accent-yellow); }
        .swatch-cyan { background: var(--accent-cyan); }
        .swatch-magenta { background: var(--accent-magenta); }

        .tree-window:hover {
          transform: none;
          box-shadow: 5px 5px 0px var(--border-color);
        }

        .tree-board {
          padding: 2rem 1.5rem 2.25rem;
          background: var(--bg-card-secondary);
          background-image: radial-gradient(var(--bg-pattern-color) 1.5px, transparent 1.5px);
          background-size: 16px 16px;
        }

        /* Desktop Tech-Tree Grid */
        .tree-top-row {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 0;
        }

        .tree-side-branch {
          display: flex;
          align-items: center;
          min-width: 0;
        }

        .tree-side-branch.branch-right {
          flex-direction: row-reverse;
        }

        .tree-leaves-col {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
          position: relative;
        }

        .branch-left .tree-leaves-col {
          padding-right: 16px;
        }

        .branch-right .tree-leaves-col {
          padding-left: 16px;
        }

        .tree-leaves-col::before {
          content: '';
          position: absolute;
          top: 15px;
          bottom: 15px;
          width: 3px;
          background: var(--border-color);
          opacity: 0.35;
        }

        .branch-left .tree-leaves-col::before {
          right: 0;
        }

        .branch-right .tree-leaves-col::before {
          left: 0;
        }

        .tree-side-branch.is-on .tree-leaves-col::before {
          opacity: 1;
        }

        .tree-leaf-row {
          position: relative;
          display: flex;
          align-items: center;
        }

        .branch-left .tree-leaf-row {
          justify-content: flex-end;
        }

        .branch-right .tree-leaf-row {
          justify-content: flex-start;
        }

        .tree-leaf-row::after {
          content: '';
          position: absolute;
          top: 50%;
          width: 16px;
          height: 3px;
          background: var(--border-color);
          opacity: 0.3;
          transform: translateY(-50%);
        }

        .branch-left .tree-leaf-row::after {
          right: -16px;
        }

        .branch-right .tree-leaf-row::after {
          left: -16px;
        }

        .tree-leaf-row.wire-on::after {
          opacity: 1;
        }

        .tree-hub-connector {
          width: 20px;
          height: 4px;
          flex-shrink: 0;
          background: var(--border-color);
          opacity: 0.3;
        }

        .tree-hub-connector.wire-on {
          background: var(--wire-color);
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
          height: 6px;
          opacity: 1;
        }

        /* Center Root Column */
        .tree-root-col {
          display: flex;
          align-items: center;
          align-self: stretch;
          position: relative;
        }

        .tree-root-col::after {
          content: '';
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          top: calc(50% + 28px);
          bottom: 0;
          width: 6px;
          background: var(--border-color);
          opacity: 0.3;
          z-index: 0;
        }

        .tree-root-col.tools-stem-on::after {
          width: 8px;
          background: var(--accent-magenta);
          border-left: 1.5px solid var(--border-color);
          border-right: 1.5px solid var(--border-color);
          opacity: 1;
        }

        .tree-root-wire {
          width: 22px;
          height: 6px;
          background: var(--border-color);
          opacity: 0.3;
          position: relative;
          z-index: 1;
        }

        .tree-root-wire.wire-on {
          background: var(--wire-color);
          border-top: 1.5px solid var(--border-color);
          border-bottom: 1.5px solid var(--border-color);
          height: 8px;
          opacity: 1;
        }

        .tree-root-hub {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.35rem;
          min-width: 118px;
          padding: 0.9rem 1rem;
          background: #171717;
          color: #E8E4D4;
          border: 3px solid var(--border-color);
          box-shadow: 4px 4px 0px var(--accent-yellow), 6px 6px 0px var(--border-color);
          transition: transform var(--transition-fast), box-shadow var(--transition-fast);
        }

        .tree-root-hub:hover,
        .tree-root-hub.is-selected {
          transform: translate(-2px, -2px);
          box-shadow: 6px 6px 0px var(--accent-yellow), 8px 8px 0px var(--border-color);
        }

        .tree-root-title {
          font-family: var(--font-pixel);
          font-size: 0.56rem;
          font-weight: 700;
          letter-spacing: 0.04em;
        }

        /* Branch Hub Button */
        .tree-branch-hub {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.35rem;
          min-width: 108px;
          padding: 0.75rem 0.75rem;
          border: 2.5px solid var(--border-color);
          box-shadow: 3px 3px 0px var(--border-color);
          flex-shrink: 0;
          transition: transform var(--transition-fast), box-shadow var(--transition-fast), opacity 0.16s ease;
        }

        .tree-branch-hub:hover {
          transform: translate(-2px, -2px);
          box-shadow: 5px 5px 0px var(--border-color);
        }

        .tree-branch-hub.is-selected {
          outline: 3px solid var(--accent-magenta);
          outline-offset: 2px;
        }

        .tree-branch-title {
          font-family: var(--font-pixel);
          font-size: 0.48rem;
          font-weight: 700;
          text-align: center;
          line-height: 1.35;
        }

        /* Leaf Nodes */
        .tree-leaf-node {
          display: inline-flex;
          align-items: center;
          max-width: 100%;
          padding: 0.38rem 0.7rem;
          background: var(--bg-card);
          color: var(--text-primary);
          border: 2px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          font-family: var(--font-heading);
          font-size: 0.78rem;
          font-weight: 800;
          text-align: left;
          transition: transform var(--transition-fast), background-color var(--transition-fast), opacity 0.16s ease, box-shadow var(--transition-fast);
        }

        .tree-leaf-node.is-dim {
          opacity: 0.38;
        }

        .tree-leaf-node:hover {
          opacity: 1;
          background: var(--node-color);
          color: var(--node-text);
          transform: translate(-1px, -1px);
          box-shadow: 3px 3px 0px var(--border-color);
        }

        .tree-leaf-node.is-selected {
          opacity: 1;
          background: var(--node-color);
          color: var(--node-text);
          outline: 2.5px solid #171717;
          outline-offset: 2px;
        }

        .tree-leaf-label {
          line-height: 1.2;
        }

        .tree-side-branch.is-dim .tree-branch-hub {
          opacity: 0.45;
        }

        /* Bottom Tools Branch */
        .tree-bottom-branch {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-top: -2px;
        }

        .tree-bottom-branch.is-dim .tree-branch-hub {
          opacity: 0.45;
        }

        .tree-vertical-stem {
          width: 6px;
          height: 28px;
          background: var(--border-color);
          opacity: 0.3;
        }

        .tree-vertical-stem.short {
          height: 16px;
        }

        .tree-vertical-stem.wire-on {
          width: 8px;
          background: var(--wire-color);
          border-left: 1.5px solid var(--border-color);
          border-right: 1.5px solid var(--border-color);
          opacity: 1;
        }

        .tree-bottom-bus {
          width: min(76%, 620px);
          height: 3px;
          background: var(--border-color);
          opacity: 0.3;
          margin-bottom: 0.85rem;
        }

        .tree-bottom-bus.wire-on {
          opacity: 1;
          background: var(--wire-color);
          height: 4px;
        }

        .tree-bottom-leaves {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0.6rem;
          width: min(86%, 720px);
        }

        .bottom-leaf {
          justify-content: center;
          width: 100%;
          text-align: center;
        }

        /* Readout Footer Bar */
        .tree-readout-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
          padding: 0.85rem 1.5rem;
          background: #141414;
          color: #E8E4D4;
          border-top: var(--border-width) solid var(--border-color);
          font-family: var(--font-mono);
          font-size: 0.82rem;
          animation: readoutIn 0.14s ease-out;
        }

        @keyframes readoutIn {
          from { opacity: 0.5; }
          to { opacity: 1; }
        }

        .readout-left {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          flex-wrap: wrap;
        }

        .readout-chip {
          font-family: var(--font-pixel);
          font-size: 0.48rem;
          font-weight: 700;
          padding: 0.2rem 0.45rem;
          border: 1.5px solid #000000;
        }

        .chip-root {
          background: var(--accent-yellow);
          color: #171717;
        }

        .readout-text {
          color: #E8E4D4;
          line-height: 1.4;
        }

        .readout-meta {
          font-family: var(--font-pixel);
          font-size: 0.5rem;
          color: var(--accent-yellow);
        }

        .readout-reset {
          font-family: var(--font-pixel);
          font-size: 0.5rem;
          font-weight: 700;
          color: var(--accent-yellow);
          background: transparent;
          cursor: pointer;
        }

        .readout-reset:hover {
          text-decoration: underline;
        }

        /* Mobile Layout */
        .tree-mobile-layout {
          display: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .tree-readout-bar {
            animation: none;
          }
        }

        @media (max-width: 960px) {
          .tree-desktop-layout {
            display: none;
          }

          .tree-mobile-layout {
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
          }

          .tree-board {
            padding: 1.25rem;
          }

          .mobile-root {
            width: 100%;
            flex-direction: row;
            justify-content: center;
            gap: 0.65rem;
            padding: 0.75rem 1rem;
          }

          .mobile-branches {
            display: flex;
            flex-direction: column;
            gap: 0.85rem;
          }

          .mobile-branch {
            display: flex;
            flex-direction: column;
          }

          .mobile-branch.is-dim .mobile-branch-hub {
            opacity: 0.65;
          }

          .mobile-branch-hub {
            width: 100%;
            flex-direction: row;
            justify-content: flex-start;
            gap: 0.6rem;
            padding: 0.65rem 0.85rem;
          }

          .mobile-branch-toggle {
            margin-left: auto;
            width: 20px;
            height: 20px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background: #171717;
            color: #E8E4D4;
            border: 1.5px solid #000000;
            font-family: var(--font-mono);
            font-size: 0.9rem;
            font-weight: 900;
            line-height: 1;
          }

          .mobile-leaves-rail {
            margin-left: 14px;
            padding: 0.7rem 0 0.15rem 0.85rem;
            border-left: 3px solid var(--wire-color);
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
          }

          .mobile-leaf {
            padding: 0.36rem 0.65rem;
            font-size: 0.78rem;
          }

          .tree-readout-bar {
            padding: 0.85rem 1.15rem;
          }
        }
      `}</style>
    </section>
  );
}
