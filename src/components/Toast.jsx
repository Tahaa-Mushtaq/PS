import React, { useEffect } from 'react';

export default function Toast({ message, onClose, variant = 'success' }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4500);
    return () => clearTimeout(timer);
  }, [onClose]);

  const isError = variant === 'error';

  return (
    <div className="retro-window retro-toast-popup" role={isError ? 'alert' : 'status'}>
      <div className={`retro-toast-header ${isError ? 'toast-error' : ''}`}>
        <span className="toast-title">
          {isError ? 'TRANSMIT_ERROR.SYS' : 'MESSAGE_SENT.SYS'}
        </span>
        <button onClick={onClose} className="retro-toast-close" aria-label="Close notification">
          ×
        </button>
      </div>
      <div className="retro-toast-body">
        <p className="toast-text">{message}</p>
      </div>

      <style>{`
        .retro-toast-popup {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          z-index: 3000;
          width: 320px;
          background: var(--bg-card);
          animation: retroSlideIn 0.2s cubic-bezier(0.2, 0, 0, 1);
        }

        .retro-toast-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.6rem 1rem;
          background: var(--accent-yellow);
          border-bottom: var(--border-width) solid var(--border-color);
          color: #171717;
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 0.8rem;
        }

        .retro-toast-header.toast-error {
          background: var(--accent-magenta);
          color: #E8E4D4;
        }

        .retro-toast-header.toast-error .retro-toast-close {
          color: #E8E4D4;
        }

        .toast-title {
          letter-spacing: 0.04em;
        }

        .retro-toast-close {
          font-size: 1.2rem;
          font-weight: 900;
          cursor: pointer;
          color: #171717;
          line-height: 1;
        }

        .retro-toast-body {
          padding: 1rem 1.25rem;
        }

        .toast-text {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1.4;
        }

        @keyframes retroSlideIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
