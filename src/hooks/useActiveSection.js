import { useState, useEffect } from 'react';

/**
 * Tracks which section is currently active in the viewport.
 * Uses IntersectionObserver with a "center of screen" rootMargin.
 *
 * @param {string[]} sectionIds - Array of element IDs to observe.
 * @returns {string} - The ID of the currently active section.
 */
const useActiveSection = (sectionIds) => {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        // Fires when section center crosses the middle of the viewport
        rootMargin: '-45% 0px -45% 0px',
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeSection;
};

export default useActiveSection;
