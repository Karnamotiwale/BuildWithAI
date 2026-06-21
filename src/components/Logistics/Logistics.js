import React from 'react';
import { useReveal } from '../../hooks/useReveal';
import { LOGISTICS_TILES, REQUIREMENTS_ROWS } from '../../constants/data';
import './Logistics.css';

function LogisticsTile({ icon, title, val }) {
  const reveal = useReveal();

  return (
    <div ref={reveal.ref} className={`${reveal.revealClass} logistics-tile`}>
      <div className="logistics-tile__icon" aria-hidden="true">{icon}</div>
      <div className="logistics-tile__title">{title}</div>
      <div className="logistics-tile__val">{val}</div>
    </div>
  );
}

function Logistics() {
  const labelReveal = useReveal();
  const headReveal  = useReveal();
  const tableReveal = useReveal();

  return (
    <section id="logistics" className="logistics" aria-label="Program logistics">
      <div className="container">
        <span ref={labelReveal.ref} className={`${labelReveal.revealClass} section-label`}>Logistics</span>
        <h2 ref={headReveal.ref} className={`${headReveal.revealClass} section-headline`}>
          Everything You Need to Know Before Enrolling
        </h2>

        <div className="logistics__grid">
          {LOGISTICS_TILES.map((tile) => (
            <LogisticsTile key={tile.title} {...tile} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Logistics;
