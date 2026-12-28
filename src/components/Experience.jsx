import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  Users,
  Calendar,
  MapPin,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  TrainFront,
  ArrowLeftRight
} from 'lucide-react';
import { retroSound } from '../utils/soundEffects';

const MONTH_INDEX = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11
};

const TIMELINE_LINES = [
  {
    id: 'work',
    code: 'LINE Y',
    shortCode: 'Y',
    label: 'WORK EXPERIENCE',
    mapTitle: 'YELLOW_LINE_WORK.MAP',
    stationPrefix: 'Y',
    otherLineId: 'leadership',
    otherCode: 'LINE C',
    icon: Briefcase
  },
  {
    id: 'leadership',
    code: 'LINE C',
    shortCode: 'C',
    label: 'LEADERSHIP, CO-CURRICULAR & VOLUNTEERING',
    mapTitle: 'CYAN_LINE_LEADERSHIP.MAP',
    stationPrefix: 'C',
    otherLineId: 'work',
    otherCode: 'LINE Y',
    icon: Users
  }
];

function parseDatePart(part) {
  if (!part) return null;
  const match = part.trim().match(/([A-Za-z]{3,})?\s*(\d{4})/);
  if (!match) return null;
  const monthKey = (match[1] || 'jan').slice(0, 3).toLowerCase();
  const month = MONTH_INDEX[monthKey] ?? 0;
  const year = Number(match[2]);
  return year * 12 + month;
}

function parseStartTimestamp(period) {
  if (!period) return 0;
  const startPart = period.split(/[—–-]/)[0];
  return parseDatePart(startPart) ?? 0;
}

function isCurrentRole(period) {
  return Boolean(period && /present|current/i.test(period));
}

function getDurationLabel(period) {
  if (!period) return '';
  if (isCurrentRole(period)) return 'ONGOING';

  const parts = period.split(/[—–-]/);
  if (parts.length < 2) return '';

  const start = parseDatePart(parts[0]);
  const end = parseDatePart(parts[1]);
  if (start === null || end === null || end < start) return '';

  const totalMonths = end - start + 1;
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years > 0 && months > 0) {
    return `${years} YR ${months} MO${months > 1 ? 'S' : ''}`;
  }
  if (years > 0) {
    return `${years} YR${years > 1 ? 'S' : ''}`;
  }
  return `${months} MO${months > 1 ? 'S' : ''}`;
}

function getShortDate(period) {
  if (!period) return '';
  return period.split(/[—–-]/)[0].trim().toUpperCase();
}

function getShortStationName(company) {
  return company
    .replace(/\s*[—–-]\s*SRM University-AP/i, '')
    .replace(/\s+FZE$/i, '')
    .replace(/\s*\(Pausch Lab\)/i, '')
    .trim();
}

export default function Experience({ experiences = [] }) {
  const [activeLineId, setActiveLineId] = useState('work');

  const linesData = useMemo(() => {
    const sortChrono = (list) =>
      [...list].sort((a, b) => parseStartTimestamp(a.period) - parseStartTimestamp(b.period));

    return {
      work: sortChrono(experiences.filter((exp) => (exp.category || 'work') === 'work')),
      leadership: sortChrono(experiences.filter((exp) => exp.category === 'leadership'))
    };
  }, [experiences]);

  const [selectedStopByLine, setSelectedStopByLine] = useState(() => ({
    work: Math.max(0, linesData.work.length - 1),
    leadership: Math.max(0, linesData.leadership.length - 1)
  }));

  const activeLine = TIMELINE_LINES.find((l) => l.id === activeLineId) || TIMELINE_LINES[0];
  const stops = linesData[activeLineId] || [];
  const rawSelectedIdx = selectedStopByLine[activeLineId] ?? Math.max(0, stops.length - 1);
  const selectedIdx = stops.length > 0 ? Math.min(Math.max(0, rawSelectedIdx), stops.length - 1) : 0;
  const selectedStop = stops[selectedIdx];
  const nextStop = selectedIdx < stops.length - 1 ? stops[selectedIdx + 1] : null;
  const isSelectedCurrent = selectedStop ? isCurrentRole(selectedStop.period) : false;
  const selectedDuration = selectedStop ? getDurationLabel(selectedStop.period) : '';

  const progressRatio = stops.length > 1 ? selectedIdx / (stops.length - 1) : 1;
  const trackInset = stops.length > 0 ? 50 / stops.length : 12.5;

  const selectStop = (index) => {
    if (index < 0 || index >= stops.length) return;
    retroSound.playClick();
    setSelectedStopByLine((prev) => ({
      ...prev,
      [activeLineId]: index
    }));
  };

  const handleLineChange = (lineId) => {
    if (lineId === activeLineId) return;
    retroSound.playClick();
    setActiveLineId(lineId);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight' && selectedIdx < stops.length - 1) {
      e.preventDefault();
      selectStop(selectedIdx + 1);
    } else if (e.key === 'ArrowLeft' && selectedIdx > 0) {
      e.preventDefault();
      selectStop(selectedIdx - 1);
    }
  };

  const paddedStationNumber = String(selectedIdx + 1).padStart(2, '0');
  const paddedTotal = String(stops.length).padStart(2, '0');

  return (
    <section id="experience" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <TrainFront size={14} />
            <span>04. EXPERIENCE &amp; LEADERSHIP</span>
          </div>
          <h2 className="section-title">
            CAREER <span className="gradient-text">TIMELINE</span>
          </h2>
          <p className="section-subtitle">
            Follow the route from early stops to the current station — click any stop or use ← → keys to ride along.
          </p>
        </div>

        {/* Retro Transit Line Tabs */}
        <div className="metro-tabs-bar" role="tablist" aria-label="Career transit lines">
          {TIMELINE_LINES.map((line) => {
            const Icon = line.icon;
            const isActive = activeLineId === line.id;
            const count = (linesData[line.id] || []).length;
            return (
              <button
                key={line.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`retro-tab metro-tab ${isActive ? `active line-${line.id}` : ''}`}
                onClick={() => handleLineChange(line.id)}
                onMouseEnter={() => retroSound.playHover()}
              >
                <span className={`metro-roundel roundel-${line.id}`} aria-hidden="true">
                  {line.shortCode}
                </span>
                <Icon size={14} />
                <span className="metro-tab-label">{line.label}</span>
                <span className="metro-tab-count">{String(count).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>

        {/* Metro Route Map & Station Panel */}
        {stops.length > 0 && (
          <div
            className={`metro-container line-theme-${activeLineId}`}
            role="tabpanel"
            onKeyDown={handleKeyDown}
          >
            {/* Route Map Window */}
            <div className="retro-window metro-map-window">
              <div className="retro-window-header">
                <div className="retro-window-dots">
                  <span className="retro-dot dot-red"></span>
                  <span className="retro-dot dot-yellow"></span>
                  <span className="retro-dot dot-green"></span>
                </div>
                <span className="retro-window-title">{activeLine.mapTitle}</span>
                <span className="metro-header-meta">
                  {activeLine.code} • {paddedTotal} STOPS
                </span>
              </div>

              <div className="metro-map-body">
                {/* Route Legend & Transfer Bar */}
                <div className="metro-route-legend">
                  <div className="metro-legend-left">
                    <span className="metro-legend-pill">
                      <span className={`metro-roundel roundel-${activeLineId} roundel-sm`} aria-hidden="true">
                        {activeLine.shortCode}
                      </span>
                      <span>{activeLine.code}</span>
                    </span>
                    <span className="metro-legend-hint">
                      START → {stops.some((s) => isCurrentRole(s.period)) ? 'CURRENT' : 'TERM'}
                    </span>
                  </div>

                  <button
                    type="button"
                    className={`metro-transfer-btn transfer-to-${activeLine.otherLineId}`}
                    onClick={() => handleLineChange(activeLine.otherLineId)}
                    onMouseEnter={() => retroSound.playHover()}
                    title={`Switch to ${activeLine.otherCode}`}
                  >
                    <ArrowLeftRight size={12} />
                    <span>TRANSFER: {activeLine.otherCode}</span>
                  </button>
                </div>

                {/* Transit Track & Station Stops */}
                <div
                  className="metro-track-wrapper"
                  style={{
                    '--track-inset': `${trackInset}%`,
                    '--progress-ratio': progressRatio
                  }}
                >
                  {/* Sliding Train Marker (Desktop) */}
                  <div className="metro-train-lane" aria-hidden="true">
                    <div
                      className="metro-train-marker"
                      style={{
                        left: `calc(${trackInset}% + (100% - ${trackInset * 2}%) * ${progressRatio})`
                      }}
                    >
                      <TrainFront size={12} />
                    </div>
                  </div>

                  {/* Base Rail + Active Progress Rail */}
                  <div className="metro-track-line" aria-hidden="true">
                    <div className="metro-track-progress"></div>
                  </div>

                  <ol className="metro-stations-list">
                    {stops.map((exp, idx) => {
                      const isActive = idx === selectedIdx;
                      const isTraveled = idx <= selectedIdx;
                      const isCurrent = isCurrentRole(exp.period);
                      const isFirst = idx === 0;
                      const isLast = idx === stops.length - 1;
                      const stationCode = `${activeLine.stationPrefix}${String(idx + 1).padStart(2, '0')}`;
                      const shortCompany = getShortStationName(exp.company);

                      return (
                        <li key={`${activeLineId}-${exp.company}-${exp.role}-${idx}`} className="metro-station-item">
                          <button
                            type="button"
                            className={`metro-station-btn ${isActive ? 'is-active' : ''} ${isTraveled ? 'is-traveled' : ''} ${isCurrent ? 'is-current' : ''}`}
                            aria-current={isActive ? 'step' : undefined}
                            onClick={() => selectStop(idx)}
                            onMouseEnter={() => retroSound.playHover()}
                          >
                            {/* Date above track (desktop) */}
                            <span className="metro-station-date">
                              {isCurrent ? 'CURRENT' : getShortDate(exp.period)}
                            </span>

                            {/* Station Node */}
                            <span className="metro-node-wrap">
                              {isCurrent && <span className="metro-pulse-ring" aria-hidden="true"></span>}
                              <span className="metro-node">
                                <span>{stationCode}</span>
                              </span>
                            </span>

                            {/* Station Labels */}
                            <span className="metro-station-text">
                              <span className="metro-station-mobile-date">
                                {isCurrent ? 'CURRENT • ' : ''}
                                {getShortDate(exp.period)}
                              </span>
                              <span className="metro-station-name">{shortCompany}</span>
                              <span className="metro-station-role">{exp.role}</span>
                              {(isFirst || isLast) && (
                                <span className={`metro-cap-tag ${isLast && isCurrent ? 'cap-live' : ''}`}>
                                  {isFirst ? 'START' : isCurrent ? 'LIVE STOP' : 'TERM'}
                                </span>
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>
            </div>

            {/* Selected Station Info Panel */}
            {selectedStop && (
              <div className="retro-window station-detail-window">
                <div className="retro-window-header">
                  <div className="retro-window-dots">
                    <span className="retro-dot dot-red"></span>
                    <span className="retro-dot dot-yellow"></span>
                    <span className="retro-dot dot-green"></span>
                  </div>
                  <span className="retro-window-title">
                    STATION_{activeLine.stationPrefix}{paddedStationNumber}.SYS
                  </span>
                  {isSelectedCurrent ? (
                    <span className="station-live-tag">
                      <span className="station-live-dot" aria-hidden="true"></span>
                      NOW
                    </span>
                  ) : (
                    <span className="metro-header-meta">STOP {paddedStationNumber}/{paddedTotal}</span>
                  )}
                </div>

                {/* LED Departure Strip */}
                <div className="station-led-bar">
                  <div className="led-group">
                    <span className="led-label">PLATFORM</span>
                    <span className="led-value">{activeLine.stationPrefix}{paddedStationNumber}</span>
                    {selectedDuration && (
                      <>
                        <span className="led-sep" aria-hidden="true">•</span>
                        <span className="led-label">TENURE</span>
                        <span className="led-value">{selectedDuration}</span>
                      </>
                    )}
                  </div>

                  {nextStop ? (
                    <button
                      type="button"
                      className="led-next-btn"
                      onClick={() => selectStop(selectedIdx + 1)}
                      onMouseEnter={() => retroSound.playHover()}
                    >
                      <span className="led-label">NEXT →</span>
                      <span className="led-value">{getShortStationName(nextStop.company).toUpperCase()}</span>
                    </button>
                  ) : (
                    <span className="led-terminus">
                      {isSelectedCurrent ? '● CURRENT TERMINUS' : '■ END OF LINE'}
                    </span>
                  )}
                </div>

                <div className="station-detail-body" key={`${activeLineId}-${selectedIdx}`}>
                  <div className="station-header">
                    <div className="station-title-group">
                      <div className="station-code-row">
                        <span className={`metro-roundel roundel-${activeLineId} roundel-sm`} aria-hidden="true">
                          {activeLine.shortCode}
                        </span>
                        <span className="station-code-chip">
                          {activeLine.stationPrefix}{paddedStationNumber}
                        </span>
                        <span className="station-company-badge">{selectedStop.company}</span>
                      </div>
                      <h3 className="station-role-title">{selectedStop.role.toUpperCase()}</h3>
                    </div>

                    <div className="station-meta">
                      {selectedStop.period && (
                        <span className="retro-badge meta-item">
                          <Calendar size={13} />
                          <span>{selectedStop.period}</span>
                        </span>
                      )}
                      {selectedStop.location && (
                        <span className="retro-badge meta-item">
                          <MapPin size={13} />
                          <span>{selectedStop.location}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="station-description">{selectedStop.description}</p>

                  {selectedStop.achievements && selectedStop.achievements.length > 0 && (
                    <ul className="station-achievements-list">
                      {selectedStop.achievements.map((ach, aIdx) => (
                        <li key={aIdx} className="station-achievement-item">
                          <CheckSquare size={16} className="station-ach-icon" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Prev / Next Stop Controls */}
                <div className="station-nav-footer">
                  <button
                    type="button"
                    className="retro-btn retro-btn-light station-nav-btn"
                    disabled={selectedIdx === 0}
                    onClick={() => selectStop(selectedIdx - 1)}
                    onMouseEnter={() => {
                      if (selectedIdx > 0) retroSound.playHover();
                    }}
                  >
                    <ChevronLeft size={14} />
                    <span>PREV STOP</span>
                  </button>

                  <span className="station-progress-label">
                    STOP {paddedStationNumber} / {paddedTotal}
                  </span>

                  <button
                    type="button"
                    className={`retro-btn ${activeLineId === 'work' ? 'retro-btn-yellow' : 'retro-btn-cyan'} station-nav-btn`}
                    disabled={selectedIdx === stops.length - 1}
                    onClick={() => selectStop(selectedIdx + 1)}
                    onMouseEnter={() => {
                      if (selectedIdx < stops.length - 1) retroSound.playHover();
                    }}
                  >
                    <span>NEXT STOP</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        .metro-tabs-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.85rem;
          margin-bottom: 2.25rem;
          flex-wrap: wrap;
        }

        .metro-tab {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          padding: 0.6rem 1rem;
          line-height: 1.4;
          max-width: 100%;
          text-align: center;
        }

        .metro-tab svg {
          flex-shrink: 0;
        }

        .metro-tab.active.line-leadership {
          background: var(--accent-cyan);
          color: #171717;
        }

        /* Subway Roundel Badge */
        .metro-roundel {
          width: 22px;
          height: 22px;
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-pixel);
          font-size: 0.55rem;
          font-weight: 700;
          color: #171717;
          border: 2px solid var(--border-color);
          box-shadow: 1.5px 1.5px 0px var(--border-color);
        }

        .metro-roundel.roundel-work {
          background: var(--accent-yellow);
        }

        .metro-roundel.roundel-leadership {
          background: var(--accent-cyan);
        }

        .metro-roundel.roundel-sm {
          width: 18px;
          height: 18px;
          font-size: 0.48rem;
        }

        .metro-tab.active .metro-roundel {
          background: #171717;
          border-color: #171717;
          box-shadow: none;
        }

        .metro-tab.active.line-work .metro-roundel {
          color: var(--accent-yellow);
        }

        .metro-tab.active.line-leadership .metro-roundel {
          color: var(--accent-cyan);
        }

        .metro-tab-count {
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

        .metro-tab.active .metro-tab-count {
          background: #171717;
          color: var(--accent-yellow);
          border-color: #171717;
        }

        .metro-tab.active.line-leadership .metro-tab-count {
          color: var(--accent-cyan);
        }

        /* Metro Theme Variables */
        .metro-container {
          max-width: 1000px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
          --line-color: var(--accent-yellow);
        }

        .metro-container.line-theme-leadership {
          --line-color: var(--accent-cyan);
        }

        .metro-map-window:hover,
        .station-detail-window:hover {
          transform: none;
          box-shadow: 5px 5px 0px var(--border-color);
        }

        .metro-header-meta {
          font-family: var(--font-pixel);
          font-size: 0.54rem;
          color: var(--text-header);
          opacity: 0.78;
        }

        /* Map Body */
        .metro-map-body {
          padding: 1.35rem 1.75rem 1.85rem;
          background: var(--bg-card-secondary);
          background-image: radial-gradient(var(--bg-pattern-color) 1.5px, transparent 1.5px);
          background-size: 16px 16px;
        }

        .metro-route-legend {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          flex-wrap: wrap;
          margin-bottom: 1.25rem;
        }

        .metro-legend-left {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .metro-legend-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.22rem 0.55rem 0.22rem 0.28rem;
          background: var(--bg-card);
          border: 2px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          font-family: var(--font-pixel);
          font-size: 0.52rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .metro-legend-hint {
          font-family: var(--font-pixel);
          font-size: 0.5rem;
          color: var(--text-muted);
          letter-spacing: 0.04em;
        }

        .metro-transfer-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.3rem 0.65rem;
          font-family: var(--font-pixel);
          font-size: 0.5rem;
          font-weight: 700;
          color: #171717;
          border: 2px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          transition: transform var(--transition-fast), box-shadow var(--transition-fast);
        }

        .metro-transfer-btn.transfer-to-leadership {
          background: var(--accent-cyan);
        }

        .metro-transfer-btn.transfer-to-work {
          background: var(--accent-yellow);
        }

        .metro-transfer-btn:hover {
          transform: translate(-1px, -1px);
          box-shadow: 3px 3px 0px var(--border-color);
        }

        /* Horizontal Metro Track (Desktop) */
        .metro-track-wrapper {
          position: relative;
        }

        /* Sliding Train Lane */
        .metro-train-lane {
          position: relative;
          height: 24px;
          margin-bottom: 0.25rem;
        }

        .metro-train-marker {
          position: absolute;
          top: 0;
          transform: translateX(-50%);
          width: 28px;
          height: 22px;
          background: var(--line-color);
          color: #171717;
          border: 2px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: left 0.38s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .metro-train-marker::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 0;
          border-left: 4px solid transparent;
          border-right: 4px solid transparent;
          border-top: 5px solid var(--border-color);
        }

        /* Base Rail + Traveled Progress Fill */
        .metro-track-line {
          position: absolute;
          /* 24px train lane + 4px margin + 4px btn pad + 16px date + 12px gap + 24px half node - 6px half track */
          top: 78px;
          left: var(--track-inset, 12.5%);
          right: var(--track-inset, 12.5%);
          height: 12px;
          background: repeating-linear-gradient(
            -45deg,
            var(--bg-card) 0px,
            var(--bg-card) 6px,
            var(--bg-pattern-color) 6px,
            var(--bg-pattern-color) 12px
          );
          border: 2.5px solid var(--border-color);
          box-shadow: 0 3px 0 var(--border-color);
          overflow: hidden;
          z-index: 1;
        }

        .metro-track-progress {
          height: 100%;
          width: calc(var(--progress-ratio, 1) * 100%);
          background: repeating-linear-gradient(
            90deg,
            var(--line-color) 0px,
            var(--line-color) 18px,
            rgba(23, 23, 23, 0.14) 18px,
            rgba(23, 23, 23, 0.14) 22px
          );
          transition: width 0.38s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .metro-stations-list {
          list-style: none;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 0.5rem;
          position: relative;
          z-index: 2;
        }

        .metro-station-item {
          flex: 1;
          min-width: 0;
        }

        .metro-station-btn {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          background: transparent;
          padding: 0.25rem;
          color: var(--text-primary);
          transition: transform var(--transition-fast);
        }

        .metro-station-btn:focus-visible .metro-node {
          outline: 3px solid var(--accent-magenta);
          outline-offset: 4px;
        }

        .metro-station-date {
          font-family: var(--font-pixel);
          font-size: 0.5rem;
          font-weight: 700;
          color: var(--text-muted);
          margin-bottom: 0.75rem;
          height: 16px;
          display: inline-flex;
          align-items: center;
          padding: 0.1rem 0.4rem;
          border: 1.5px solid transparent;
          white-space: nowrap;
        }

        .metro-station-btn.is-active .metro-station-date {
          color: #171717;
          background: var(--line-color);
          border-color: var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
        }

        .metro-station-btn.is-current:not(.is-active) .metro-station-date {
          color: #E8E4D4;
          background: var(--accent-magenta);
          border-color: var(--border-color);
        }

        .metro-node-wrap {
          position: relative;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 0.85rem;
        }

        .metro-node {
          position: relative;
          z-index: 2;
          width: 40px;
          height: 40px;
          background: var(--bg-card);
          color: var(--text-primary);
          border: 3px solid var(--border-color);
          box-shadow: 3px 3px 0px var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-pixel);
          font-size: 0.58rem;
          font-weight: 700;
          transition: transform var(--transition-fast), background-color var(--transition-fast), box-shadow var(--transition-fast);
        }

        .metro-station-btn.is-traveled:not(.is-active) .metro-node {
          border-color: var(--border-color);
          background: var(--bg-card);
          box-shadow: 3px 3px 0px var(--line-color), 4px 4px 0px var(--border-color);
        }

        .metro-station-btn:hover .metro-node {
          transform: translate(-2px, -2px);
          background: var(--line-color);
          color: #171717;
          box-shadow: 5px 5px 0px var(--border-color);
        }

        .metro-station-btn.is-active .metro-node {
          width: 46px;
          height: 46px;
          background: var(--line-color);
          color: #171717;
          box-shadow: 4px 4px 0px var(--border-color);
        }

        .metro-pulse-ring {
          position: absolute;
          inset: -2px;
          border: 2.5px solid var(--accent-magenta);
          z-index: 1;
          animation: metroPulse 1.8s ease-out infinite;
        }

        @keyframes metroPulse {
          0% {
            transform: scale(0.9);
            opacity: 0.95;
          }
          100% {
            transform: scale(1.35);
            opacity: 0;
          }
        }

        .metro-station-text {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
          padding: 0 0.25rem;
        }

        .metro-station-mobile-date {
          display: none;
        }

        .metro-station-name {
          font-family: var(--font-heading);
          font-size: 0.92rem;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1.25;
        }

        .metro-station-role {
          font-size: 0.76rem;
          font-weight: 600;
          color: var(--text-secondary);
          line-height: 1.3;
        }

        .metro-cap-tag {
          margin-top: 0.2rem;
          font-family: var(--font-pixel);
          font-size: 0.44rem;
          font-weight: 700;
          padding: 0.1rem 0.35rem;
          background: var(--bg-card);
          color: var(--text-muted);
          border: 1.5px solid var(--border-color);
          letter-spacing: 0.04em;
        }

        .metro-cap-tag.cap-live {
          background: var(--accent-magenta);
          color: #E8E4D4;
        }

        .metro-station-btn.is-active .metro-station-name {
          text-decoration: underline;
          text-decoration-thickness: 3px;
          text-decoration-color: var(--line-color);
          text-underline-offset: 3px;
        }

        /* Station LED Departure Strip */
        .station-led-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          flex-wrap: wrap;
          padding: 0.55rem 1.75rem;
          background: #141414;
          border-bottom: var(--border-width) solid var(--border-color);
          font-family: var(--font-pixel);
          font-size: 0.5rem;
          letter-spacing: 0.04em;
        }

        .led-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .led-label {
          color: #9E9A8C;
        }

        .led-value {
          color: var(--line-color);
          font-weight: 700;
        }

        .led-sep {
          color: #5C5C5C;
        }

        .led-next-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: transparent;
          padding: 0.12rem 0.35rem;
          border: 1.5px solid transparent;
          transition: border-color var(--transition-fast);
        }

        .led-next-btn:hover {
          border-color: var(--line-color);
        }

        .led-terminus {
          color: var(--line-color);
          font-weight: 700;
        }

        /* Station Info Panel */
        .station-live-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.15rem 0.45rem;
          background: var(--accent-magenta);
          color: #E8E4D4;
          border: 1.5px solid var(--border-color);
          font-family: var(--font-pixel);
          font-size: 0.5rem;
          font-weight: 700;
        }

        .station-live-dot {
          width: 6px;
          height: 6px;
          background: #E8E4D4;
        }

        .station-detail-body {
          padding: 1.75rem;
          animation: stationFadeIn 0.18s ease-out;
        }

        @keyframes stationFadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .station-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 1.25rem;
        }

        .station-title-group {
          flex: 1;
          min-width: 0;
        }

        .station-code-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-bottom: 0.55rem;
        }

        .station-code-chip {
          font-family: var(--font-pixel);
          font-size: 0.58rem;
          font-weight: 700;
          background: var(--line-color);
          color: #171717;
          padding: 0.2rem 0.5rem;
          border: 1.5px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
        }

        .station-company-badge {
          display: inline-block;
          font-family: var(--font-pixel);
          font-size: 0.58rem;
          font-weight: 700;
          color: #E8E4D4;
          background: var(--accent-magenta);
          padding: 0.2rem 0.5rem;
          border: 1.5px solid var(--border-color);
          box-shadow: 2px 2px 0px var(--border-color);
          letter-spacing: 0.03em;
        }

        .station-role-title {
          font-size: 1.4rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .station-meta {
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

        .station-description {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.65;
          margin-bottom: 1.25rem;
        }

        .station-achievements-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          padding-top: 1.1rem;
          border-top: 2px dashed var(--border-color);
        }

        .station-achievement-item {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .station-ach-icon {
          color: var(--text-primary);
          margin-top: 0.15rem;
          flex-shrink: 0;
        }

        /* Station Nav Footer */
        .station-nav-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 0.9rem 1.75rem;
          background: var(--bg-card-secondary);
          border-top: var(--border-width) solid var(--border-color);
        }

        .station-nav-btn {
          padding: 0.5rem 0.85rem;
          font-size: 0.58rem;
          gap: 0.35rem;
        }

        .station-nav-btn:disabled {
          opacity: 0.4;
          transform: none !important;
          box-shadow: 2px 2px 0px var(--border-color) !important;
          pointer-events: none;
        }

        .station-progress-label {
          font-family: var(--font-pixel);
          font-size: 0.54rem;
          font-weight: 700;
          color: var(--text-muted);
        }

        @media (prefers-reduced-motion: reduce) {
          .metro-pulse-ring,
          .station-detail-body,
          .metro-train-marker,
          .metro-track-progress {
            animation: none;
            transition: none;
          }
        }

        /* Mobile: Vertical Metro Route */
        @media (max-width: 768px) {
          .metro-tabs-bar {
            flex-direction: column;
            align-items: stretch;
          }

          .metro-tab {
            width: 100%;
            font-size: 0.58rem;
          }

          .metro-map-body {
            padding: 1.25rem;
          }

          .metro-train-lane {
            display: none;
          }

          .metro-track-line {
            top: 24px;
            bottom: 24px;
            left: 19px;
            right: auto;
            width: 10px;
            height: auto;
            background: repeating-linear-gradient(
              -45deg,
              var(--bg-card) 0px,
              var(--bg-card) 5px,
              var(--bg-pattern-color) 5px,
              var(--bg-pattern-color) 10px
            );
            box-shadow: 3px 0 0 var(--border-color);
          }

          .metro-track-progress {
            width: 100%;
            height: calc(var(--progress-ratio, 1) * 100%);
            background: var(--line-color);
            transition: height 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          }

          .metro-stations-list {
            flex-direction: column;
            gap: 1rem;
          }

          .metro-station-item {
            width: 100%;
          }

          .metro-station-btn {
            flex-direction: row;
            align-items: center;
            text-align: left;
            gap: 0.9rem;
            padding: 0.15rem 0;
          }

          .metro-station-date {
            display: none;
          }

          .metro-node-wrap {
            margin-bottom: 0;
            flex-shrink: 0;
          }

          .metro-station-text {
            align-items: flex-start;
            padding: 0;
          }

          .metro-station-mobile-date {
            display: inline-block;
            font-family: var(--font-pixel);
            font-size: 0.5rem;
            font-weight: 700;
            color: var(--text-muted);
          }

          .metro-station-btn.is-active .metro-station-mobile-date {
            color: var(--text-primary);
          }

          .station-led-bar {
            padding: 0.55rem 1.25rem;
            flex-direction: column;
            align-items: flex-start;
            gap: 0.35rem;
          }

          .led-next-btn {
            padding-left: 0;
          }

          .station-header {
            flex-direction: column;
          }

          .station-meta {
            justify-content: flex-start;
          }

          .station-detail-body {
            padding: 1.25rem;
          }

          .station-nav-footer {
            padding: 0.85rem 1.25rem;
          }

          .station-progress-label {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
