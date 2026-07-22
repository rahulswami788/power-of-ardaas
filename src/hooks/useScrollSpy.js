import { useState, useEffect } from 'react';

export default function useScrollSpy(selectors, options = {}) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const elements = selectors.map(selector => document.querySelector(selector)).filter(Boolean);
    
    if (elements.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px', // Concentrated viewport intersection boundary
      threshold: 0,
      ...options
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    }, observerOptions);

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [selectors, options]);

  return activeId;
}
