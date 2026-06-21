import { useEffect, useRef, useState } from 'react';

/**
 * useReveal
 * Attaches an IntersectionObserver to the returned ref.
 * When the element enters the viewport, the revealClass includes 'visible'
 * which triggers the CSS fade-up animation defined in index.css.
 *
 * Usage:
 *   const reveal = useReveal();
 *   <div ref={reveal.ref} className={`${reveal.revealClass} my-class`}>...</div>
 */
export function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return {
    ref,
    revealClass: visible ? 'reveal visible' : 'reveal',
  };
}
