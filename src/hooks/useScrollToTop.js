import { useState, useEffect } from 'react';

/**
 * Tracks whether the user has scrolled past a threshold,
 * used to show/hide the Back-to-Top button.
 *
 * @param {number} threshold - Scroll Y position to show button (default: 400).
 */
const useScrollToTop = (threshold = 400) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > threshold);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return { isVisible, scrollToTop };
};

export default useScrollToTop;
