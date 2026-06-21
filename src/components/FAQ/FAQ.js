import React, { useState, useRef, useEffect } from 'react';
import { useReveal } from '../../hooks/useReveal';
import { FAQS } from '../../constants/data';
import './FAQ.css';

function FAQItem({ q, a, isOpen, onToggle }) {
  const answerRef = useRef(null);
  const [height, setHeight] = useState(0);
  const reveal = useReveal();

  useEffect(() => {
    if (answerRef.current) {
      setHeight(answerRef.current.scrollHeight);
    }
  }, [a]);

  return (
    <div ref={reveal.ref} className={`${reveal.revealClass} faq-item ${isOpen ? 'faq-item--open' : ''}`} role="listitem">
      <button
        className="faq-item__question"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        {q}
        <span className="faq-item__icon" aria-hidden="true">+</span>
      </button>
      <div
        className="faq-item__answer"
        style={{ maxHeight: isOpen ? `${height}px` : '0px' }}
      >
        <div ref={answerRef} className="faq-item__answer-inner">{a}</div>
      </div>
    </div>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const labelReveal = useReveal();
  const headReveal  = useReveal();

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className="faq" aria-label="Frequently asked questions">
      <div className="container">
        <span ref={labelReveal.ref} className={`${labelReveal.revealClass} section-label faq__label`}>FAQ</span>
        <h2 ref={headReveal.ref} className={`${headReveal.revealClass} section-headline faq__headline`}>
          Questions Parents Ask Before Enrolling
        </h2>

        <div className="faq__list" role="list">
          {FAQS.map((item, i) => (
            <FAQItem
              key={i}
              q={item.q}
              a={item.a}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
