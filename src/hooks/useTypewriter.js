import { useState, useEffect, useRef, useMemo } from 'react';

/**
 * Custom React hook for retro typewriter text animation.
 *
 * @param {string[]|string} words - An array of words/sentences or a single string to type.
 * @param {Object} options - Configuration options.
 * @param {number} [options.typeSpeed=65] - Delay in ms per typed character.
 * @param {number} [options.deleteSpeed=35] - Delay in ms per deleted character.
 * @param {number} [options.delay=1800] - Pause in ms after completing a word before backspacing.
 * @param {boolean} [options.loop=true] - Whether to continuously loop through words.
 * @param {Function} [options.onType] - Callback invoked when a character is typed.
 * @returns {{
 *   displayText: string,
 *   isTyping: boolean,
 *   isDeleting: boolean,
 *   wordIndex: number,
 *   currentWord: string
 * }}
 */
export function useTypewriter(words, options = {}) {
  const {
    typeSpeed = 65,
    deleteSpeed = 35,
    delay = 1800,
    loop = true,
    paused = false,
    onType = null,
    onDelete = null,
  } = options;

  // Memoize wordList based on joined string content so reference stays stable across parent re-renders
  const wordsKey = Array.isArray(words) ? words.join('|||') : String(words || '');
  const wordList = useMemo(() => {
    return (Array.isArray(words) ? words : [words])
      .map((w) => (typeof w === 'string' ? w : String(w || '')))
      .filter(Boolean);
  }, [wordsKey]);

  const [displayText, setDisplayText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const onTypeRef = useRef(onType);
  onTypeRef.current = onType;

  const onDeleteRef = useRef(onDelete);
  onDeleteRef.current = onDelete;

  useEffect(() => {
    // If paused (e.g. scrolled out of view or tab inactive), do not schedule timers
    if (paused) return;

    if (!wordList.length) {
      setDisplayText('');
      return;
    }

    const currentWord = wordList[wordIndex % wordList.length] || '';
    let timerId;

    if (!isDeleting) {
      // Forward typing
      if (displayText.length < currentWord.length) {
        timerId = setTimeout(() => {
          const nextText = currentWord.slice(0, displayText.length + 1);
          setDisplayText(nextText);
          if (onTypeRef.current) {
            onTypeRef.current(nextText);
          }
        }, typeSpeed);
      } else {
        // Word is fully typed - wait for `delay` before backspacing
        if (loop && wordList.length > 1) {
          timerId = setTimeout(() => {
            setIsDeleting(true);
          }, delay);
        }
      }
    } else {
      // Backward deleting
      if (displayText.length > 0) {
        timerId = setTimeout(() => {
          const nextText = currentWord.slice(0, displayText.length - 1);
          setDisplayText(nextText);
          if (onDeleteRef.current) {
            onDeleteRef.current(nextText);
          }
        }, deleteSpeed);
      } else {
        // Deletion complete - pause briefly before typing next word
        timerId = setTimeout(() => {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % wordList.length);
        }, 250);
      }
    }

    return () => clearTimeout(timerId);
  }, [displayText, isDeleting, wordIndex, wordList, typeSpeed, deleteSpeed, delay, loop, paused]);

  return {
    displayText,
    isTyping: !isDeleting && displayText.length < (wordList[wordIndex % wordList.length]?.length || 0),
    isDeleting,
    wordIndex,
    currentWord: wordList[wordIndex % wordList.length] || '',
  };
}

export default useTypewriter;
