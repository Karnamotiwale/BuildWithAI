import React from 'react';
import { useReveal } from '../../hooks/useReveal';
import { TECH_BADGES, TRUST_CARDS } from '../../constants/data';
import './Instructor.css';

function TrustCard({ icon, title, sub }) {
  return (
    <div className="trust-card">
      <div className="trust-card__icon" aria-hidden="true">{icon}</div>
      <div className="trust-card__title">{title}</div>
      <div className="trust-card__sub">{sub}</div>
    </div>
  );
}

function Instructor() {
  const labelReveal   = useReveal();
  const headReveal    = useReveal();
  const profileReveal = useReveal();
  const bioReveal     = useReveal();

  return (
    <section id="instructor" className="instructor" aria-label="About the instructor">
      <div className="container">
        <span ref={labelReveal.ref} className={`${labelReveal.revealClass} section-label`}>Your Instructor</span>
        <h2 ref={headReveal.ref} className={`${headReveal.revealClass} section-headline`}>
          Learn From Someone Who Actually Does This For a Living
        </h2>

        <div className="instructor__grid">
          {/* Profile Card */}
          <div ref={profileReveal.ref} className={`${profileReveal.revealClass} instructor__profile`}>
            <div
              className="instructor__avatar"
              role="img"
              aria-label="Instructor profile photo placeholder"
            >
              👨‍💻
            </div>
            <div className="instructor__name">Karna Motiwale</div>
            <div className="instructor__title">Professional Web Developer</div>

            <div className="instructor__badges" aria-label="Technical skills">
              {TECH_BADGES.map((badge) => (
                <span key={badge} className="instructor__badge">{badge}</span>
              ))}
            </div>

            <div className="instructor__stats">
              <div className="instructor__stat">
                <div className="instructor__stat-num">6+</div>
                <div className="instructor__stat-label">Years Experience</div>
              </div>
              <div className="instructor__stat">
                <div className="instructor__stat-num">80+</div>
                <div className="instructor__stat-label">Projects Built</div>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div ref={bioReveal.ref} className={`${bioReveal.revealClass} instructor__bio`}>
            <p>
              I've spent years building websites and web applications for real clients —
              startups, e-commerce brands, and agencies. I know what it actually takes to
              succeed in this field, not just what textbooks say.
            </p>
            <p>
              Teaching teenagers wasn't something I originally planned. But after seeing
              how quickly young people pick up these skills when taught properly, I realized:
              age 13 to 17 is exactly the right time to learn this — before passive learning
              habits become permanent.
            </p>
            <p>
              Every project in this curriculum is something I've built or a simplified version
              of something I've built professionally. Nothing theoretical. Nothing artificial.
              Just real skills taught by someone who uses them every day.
            </p>

            <div className="instructor__trust-cards">
              {TRUST_CARDS.map((card) => (
                <TrustCard key={card.title} {...card} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Instructor;
