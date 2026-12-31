import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { retroSound } from '../utils/soundEffects';

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 420);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  const scrollToTop = () => {
    retroSound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <button
        type="button"
        className="retro-btn retro-btn-yellow back-to-top-btn"
        onClick={scrollToTop}
        onMouseEnter={() => retroSound.playHover()}
        aria-label="Back to top"
        title="Back to top"
      >
        <ArrowUp size={15} strokeWidth={2.75} />
        <span className="back-to-top-label">TOP</span>
      </button>

      <style>{`
        .back-to-top-btn {
          position: fixed;
          bottom: 1.5rem;
          right: 1.5rem;
          z-index: 900;
          padding: 0.55rem 0.85rem;
          font-size: 0.58rem;
          gap: 0.35rem;
          box-shadow: 4px 4px 0px var(--border-color);
          animation: backToTopIn 0.18s cubic-bezier(0.2, 0, 0, 1);
        }

        @keyframes backToTopIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .back-to-top-btn {
            animation: none;
          }
        }

        @media (max-width: 768px) {
          .back-to-top-btn {
            bottom: 1rem;
            right: 1rem;
            padding: 0.55rem 0.7rem;
          }
        }
      `}</style>
    </>
  );
}
