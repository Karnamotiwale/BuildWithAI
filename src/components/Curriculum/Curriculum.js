import React from 'react';
import { useReveal } from '../../hooks/useReveal';
import { WEEKS, CURRICULUM_STATS } from '../../constants/data';
import './Curriculum.css';

function WeekCard({ tag, icon, title, learns, builds, tools, sessions }) {
  const reveal = useReveal();

  return (
    <div ref={reveal.ref} className={`${reveal.revealClass} week-card`}>
      <div className="week-card__tag">{tag}</div>
      <div className="week-card__icon" aria-hidden="true">{icon}</div>
      <h3 className="week-card__title">{title}</h3>

      {[
        ['What They Learn', learns],
        ['What They Build', builds],
        ['Tools', tools],
      ].map(([label, value]) => (
        <div key={label} className="week-card__detail">
          <div className="week-card__detail-label">{label}</div>
          <div className="week-card__detail-value">{value}</div>
        </div>
      ))}

      <div className="week-card__sessions">{sessions}</div>
    </div>
  );
}

function Curriculum() {
  const labelReveal = useReveal();
  const headReveal  = useReveal();
  const statsReveal = useReveal();

  return (
    <section id="curriculum" className="curriculum" aria-label="Program curriculum">
      <div className="container">
        <span ref={labelReveal.ref} className={`${labelReveal.revealClass} section-label`}>Curriculum</span>
        <h2 ref={headReveal.ref} className={`${headReveal.revealClass} section-headline`}>What Happens Each Week</h2>

        <div className="curriculum__grid">
          {WEEKS.map((week) => (
            <WeekCard key={week.tag} {...week} />
          ))}
        </div>

        <div ref={statsReveal.ref} className={`${statsReveal.revealClass} curriculum__stats`} aria-label="Program summary statistics">
          {CURRICULUM_STATS.map((item, i, arr) => (
            <React.Fragment key={item}>
              <span className="curriculum__stats-item">{item}</span>
              {i < arr.length - 1 && <span className="curriculum__stats-divider" aria-hidden="true">·</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Curriculum;
