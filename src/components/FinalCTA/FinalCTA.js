import React from 'react';
import { useReveal } from '../../hooks/useReveal';
import { ENROLLMENT_FORM_URL } from '../../constants/data';
import './FinalCTA.css';

function FinalCTA() {
  const headReveal    = useReveal();
  const subReveal     = useReveal();
  const btnsReveal    = useReveal();
  const contactReveal = useReveal();

  return (
    <section id="final-cta" className="final-cta" aria-label="Final enrollment call to action">
      <div className="final-cta__overlay" aria-hidden="true" />
      <div className="container final-cta__container">
        <h2 ref={headReveal.ref} className={`${headReveal.revealClass} final-cta__headline`}>
          Your Child's First Website Is<br />2 Hrs Away
        </h2>
        <p ref={subReveal.ref} className={`${subReveal.revealClass} final-cta__sub`}>
          Limited seats. Limited time. Enrollment closes soon.
        </p>
        <div ref={btnsReveal.ref} className={`${btnsReveal.revealClass} final-cta__btns`}>
          <a
            href={ENROLLMENT_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--orange pulse-anim"
            aria-label="Enroll now for ₹199"
          >
            Enroll Now — ₹199 →
          </a>
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;
