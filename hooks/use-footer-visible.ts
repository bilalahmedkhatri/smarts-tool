import { useState, useEffect } from 'react';

export function useFooterVisible() {
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
      },
      { 
        threshold: 0,
        // Trigger a bit before the footer actually hits to make it smooth
        rootMargin: '0px 0px 50px 0px' 
      }
    );

    const footer = document.querySelector('footer');
    if (footer) {
      observer.observe(footer);
    }

    return () => {
      if (footer) {
        observer.unobserve(footer);
      }
    };
  }, []);

  return isFooterVisible;
}
