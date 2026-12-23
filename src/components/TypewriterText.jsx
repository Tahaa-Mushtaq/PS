import React, { useState, useEffect, useRef } from 'react';
import { useTypewriter } from '../hooks/useTypewriter';
import { retroSound } from '../utils/soundEffects';

/**
 * TypewriterText Component
 * Renders retro typewriter text with a classic blinking cursor and optional sound effects.
 * Automatically pauses typing and mute sounds when scrolled out of the viewport.
 */
export default function TypewriterText({
  words,
  prefix = '> ',
  typeSpeed = 65,
  deleteSpeed = 35,
  delay = 1800,
  loop = true,
  enableSound = true,
  cursorStyle = 'block', // 'block' | 'underscore' | 'pipe'
  className = '',
  ariaLabel,
}) {
  const elementRef = useRef(null);
  const [isInView, setIsInView] = useState(true);
  const [isTabActive, setIsTabActive] = useState(
    typeof document !== 'undefined' ? !document.hidden : true
  );

  // IntersectionObserver: pauses typing and sound immediately when scrolled out of view
  useEffect(() => {
    const el = elementRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        threshold: 0, // Triggers immediately when leaving or entering viewport
        rootMargin: '0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Page visibility: pause when switching browser tabs
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabActive(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const isRunning = isInView && isTabActive;

  const handleCharTyped = () => {
    if (enableSound && isRunning) {
      retroSound.playTypewriterKey();
    }
  };

  const handleCharDeleted = () => {
    if (enableSound && isRunning) {
      retroSound.playBackspaceKey();
    }
  };

  const { displayText, currentWord } = useTypewriter(words, {
    typeSpeed,
    deleteSpeed,
    delay,
    loop,
    paused: !isRunning,
    onType: handleCharTyped,
    onDelete: handleCharDeleted,
  });

  const getCursorChar = () => {
    switch (cursorStyle) {
      case 'underscore':
        return '_';
      case 'pipe':
        return '|';
      case 'block':
      default:
        return '█';
    }
  };

  return (
    <span
      ref={elementRef}
      className={`retro-typewriter ${className}`}
      aria-label={ariaLabel || currentWord}
    >
      {prefix && <span className="retro-typewriter-prefix">{prefix}</span>}
      <span className="retro-typewriter-content">{displayText}</span>
      <span
        className={`retro-typewriter-cursor cursor-${cursorStyle}`}
        aria-hidden="true"
      >
        {getCursorChar()}
      </span>
    </span>
  );
}
