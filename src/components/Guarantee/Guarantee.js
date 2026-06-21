import React from 'react';
import { useReveal } from '../../hooks/useReveal';
import './Guarantee.css';

const GUARANTEE_STATS = [
];

function Guarantee() {
  const badgeReveal = useReveal();
  const headReveal  = useReveal();
  const bodyReveal  = useReveal();
  const statsReveal = useReveal();

  return (
    <section id="guarantee" className="guarantee" aria-label="Money-back guarantee">
      <div className="guarantee__overlay" aria-hidden="true" />
      <div className="container guarantee__container">
        <div ref={badgeReveal.ref} className={`${badgeReveal.revealClass} guarantee__badge`} role="img" aria-label="100% Week-1 Money-Back Guarantee badge">
          <div className="guarantee__badge-inner" />
          <div className="guarantee__badge-text">
            100%<br />2 Hrs<br />GUARANTEE
          </div>
        </div>

        <h2 ref={headReveal.ref} className={`${headReveal.revealClass} guarantee__headline`}>
          We Take All the Risk. You Take None.
        </h2>

        <div ref={bodyReveal.ref} className={`${bodyReveal.revealClass} guarantee__body`}>
          <p>
            Enroll your child. No lengthy forms. No explanations required. No questions asked. We're confident
            enough in this program to assume all the risk. You shouldn't have to gamble on
            your child's education.
          </p>
        </div>

        <div ref={statsReveal.ref} className={`${statsReveal.revealClass} guarantee__stats`}>
          {GUARANTEE_STATS.map((item, i, arr) => (
            <React.Fragment key={item}>
              <div className="guarantee__stat">
                <span className="guarantee__stat-check">✓</span> {item}
              </div>
              {i < arr.length - 1 && <span className="guarantee__divider" aria-hidden="true">·</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Guarantee;
