import React from 'react';
import { useReveal } from '../../hooks/useReveal';
import { COMPARISON_ROWS } from '../../constants/data';
import './Problem.css';

function Problem() {
  const labelReveal = useReveal();
  const headReveal  = useReveal();
  const bodyReveal  = useReveal();
  const tableReveal = useReveal();

  return (
    <section id="problem" className="problem" aria-label="Why this matters">
      <div className="container">
        <span ref={labelReveal.ref} className={`${labelReveal.revealClass} section-label`}>Why This Matters</span>

        <h2 ref={headReveal.ref} className={`${headReveal.revealClass} section-headline problem__headline`}>
          Every Parent of a Teenager Is Thinking the Same Thing Right Now
        </h2>

        <div ref={bodyReveal.ref} className={`${bodyReveal.revealClass} problem__body`}>
          <p>
            AI is changing every job, every career, every industry — faster than any of us expected.
            The question isn't whether your child will need tech skills.{' '}
            <strong>It's whether they'll learn them now or fall behind later.</strong>
          </p>
          <p>
            Most coding programs for kids teach abstract theory or pre-built game templates
            that don't translate to real skills. Your child finishes the course, receives a
            certificate, and still can't build anything independently.
          </p>
          <p>
            This program is different. In 2 hours, your child builds{' '}
            <strong>a real, live portfolio website from scratch</strong> — using the same tools
            professional developers use every day, including AI. Not simulations.
            Not sandboxes. Real things they can show anyone.
          </p>
        </div>

        <div ref={tableReveal.ref} className={`${tableReveal.revealClass} problem__table`} role="table" aria-label="Program comparison">
          <div className="problem__table-header" role="row">
            <div className="problem__th problem__th--bad" role="columnheader">❌ What Most Programs Do</div>
            <div className="problem__th problem__th--good" role="columnheader">✅ What We Do</div>
          </div>
          {COMPARISON_ROWS.map(([bad, good], i) => (
            <div key={i} className={`problem__table-row ${i % 2 === 0 ? 'problem__table-row--alt' : ''}`} role="row">
              <div className="problem__td problem__td--bad" role="cell">{bad}</div>
              <div className="problem__td problem__td--good" role="cell">
                <span className="problem__check">✓ </span>{good}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Problem;
