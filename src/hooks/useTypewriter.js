import { useEffect, useState } from 'react';

export function useTypewriter(words, { typingSpeed = 80, deletingSpeed = 45, pauseMs = 1700, disabled = false } = {}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(() => (disabled ? words[0] || '' : ''));
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (disabled || !words.length) {
      setText(words[0] || '');
      return undefined;
    }

    const currentWord = words[wordIndex % words.length];

    let timeoutId;
    if (!isDeleting && text === currentWord) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      const nextLength = text.length + (isDeleting ? -1 : 1);
      timeoutId = window.setTimeout(
        () => setText(currentWord.slice(0, nextLength)),
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => window.clearTimeout(timeoutId);
  }, [words, wordIndex, text, isDeleting, typingSpeed, deletingSpeed, pauseMs, disabled]);

  return text;
}
