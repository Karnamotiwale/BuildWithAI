import React, { useState, useEffect, useRef } from 'react';
import { useReveal } from '../../hooks/useReveal';
import { useCountUp } from '../../hooks/useCountUp';
import { STANDARD_FEATURES, EARLYBIRD_FEATURES, ENROLLMENT_FORM_URL } from '../../constants/data';
import './Pricing.css';

function Pricing() {
  const labelReveal    = useReveal();
  const headReveal     = useReveal();
  const standardReveal = useReveal();
  const earlyReveal    = useReveal();

  /* Seat counter */
  const seatRef = useRef(null);
  const [triggered, setTriggered] = useState(false);
  const [barWidth, setBarWidth]   = useState(0);
  const count = useCountUp(14, triggered);

  useEffect(() => {
    const el = seatRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          setTimeout(() => setBarWidth(70), 200);
          obs.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="pricing" className="pricing" aria-label="Enrollment and pricing">
      <div className="container">
        <span ref={labelReveal.ref} className={`${labelReveal.revealClass} section-label pricing__label`}>Enrollment</span>
        <h2 ref={headReveal.ref} className={`${headReveal.revealClass} section-headline pricing__headline`}>
          Enrollment Is Now Open — Limited to 20 Students
        </h2>

        <div className="pricing__grid">
          {/* Standard (dimmed) */}
          <div ref={standardReveal.ref} className={`${standardReveal.revealClass} pricing-card pricing-card--dimmed`} aria-label="Standard plan - enrollment closed">
            <div className="pricing-card__label">Standard</div>
            <div className="pricing-card__old">₹4,999</div>
            <div className="pricing-card__price pricing-card__price--muted">₹4,999</div>
            <ul className="pricing-card__features">
              {STANDARD_FEATURES.map((f) => (
                <li key={f}><span className="pricing-card__check">✓</span>{f}</li>
              ))}
            </ul>
            <button className="btn pricing-card__btn pricing-card__btn--disabled" disabled aria-disabled="true">
              Enrollment Closed
            </button>
          </div>

          {/* Early Bird (featured) */}
          <div ref={earlyReveal.ref} className={`${earlyReveal.revealClass} pricing-card pricing-card--featured`} aria-label="Early bird plan - most popular">
            <div className="pricing-card__popular">⭐ Most Popular</div>
            <div className="pricing-card__label">Early Bird</div>
            <div className="pricing-card__old">₹4,999</div>
            <div className="pricing-card__price">₹2,999</div>
            <div className="pricing-card__save">Save ₹2,000</div>
            <ul className="pricing-card__features">
              {EARLYBIRD_FEATURES.map((f, i) => (
                <li key={i}>
                  <span className="pricing-card__check">✅</span>
                  {f.isBonus
                    ? <><strong>{f.text}</strong> {f.note && <em className="pricing-card__note">({f.note})</em>}</>
                    : f.text
                  }
                </li>
              ))}
            </ul>
            <div className="pricing-card__total">
              Total Value: ₹7,496 — <strong>Yours for ₹2,999</strong>
            </div>
            <a
              href={ENROLLMENT_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--orange pricing-card__btn"
              aria-label="Enroll now for ₹2,999"
            >
              Enroll Now — ₹2,999 →
            </a>
            <div className="pricing-card__secondary">
              Or{' '}
              <a
                href={ENROLLMENT_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="pricing-card__link"
              >
                reserve your seat for ₹299
              </a>{' '}
              · Adjusted against full fee
            </div>
          </div>
        </div>

        {/* Seat counter */}
        <div ref={seatRef} className="pricing__seat-counter" aria-live="polite">
          <div className="pricing__seat-label">
            <strong>{count}</strong> of 20 seats remaining · Enrollment closes soon
          </div>
          <div
            className="pricing__progress-track"
            role="progressbar"
            aria-valuenow={70}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Seat availability"
          >
            <div
              className="pricing__progress-fill"
              style={{ width: `${barWidth}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
