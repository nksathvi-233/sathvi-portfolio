import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * Reveals text word-by-word with a smooth directional masked glide when
 * scrolling down or scrolling back up, preserving natural wrapping and accessibility.
 */
export function ScrollWords({
  text,
  staggerMs = 36,
  baseDelayMs = 0,
  maxStaggerSteps = 26,
  immediate = false,
  className = '',
}) {
  const { ref, isVisible } = useScrollReveal({
    threshold: 0.02,
    rootMargin: '-12px 0px -12px 0px',
    immediate,
  });

  const words = String(text).split(' ');

  return (
    <span
      ref={ref}
      className={`scroll-words${isVisible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
    >
      {words.map((word, index) => {
        const delay = baseDelayMs + Math.min(index, maxStaggerSteps) * staggerMs;
        return (
          <span key={`${index}-${word}`}>
            <span className="word-mask">
              <span
                className="word-token"
                style={{ '--word-delay': `${delay}ms` }}
              >
                {word}
              </span>
            </span>
            {index < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </span>
  );
}
