import { useEffect, useRef } from 'react';

export function useScrollReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const currentRef = ref.current;
    
    // Default options for IntersectionObserver
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: options.threshold || 0.15,
    };

    const observerCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-reveal-active');
          if (!options.persist) {
            observer.unobserve(entry.target);
          }
        } else if (options.persist) {
          entry.target.classList.remove('animate-reveal-active');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    if (currentRef) {
      // Add initial hidden state class
      currentRef.classList.add('animate-reveal-hidden');
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [options.threshold, options.persist]);

  return ref;
}
