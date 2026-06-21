import React from 'react';
import { useReveal } from '../../hooks/useReveal';
import { HERO_STATS, ENROLLMENT_FORM_URL } from '../../constants/data';
import './Hero.css';

function CodeMockup() {
  return (
    <div className="hero__mockup" role="img" aria-label="Code editor showing HTML example">
      <div className="hero__mockup-bar">
        <span className="dot dot--red" />
        <span className="dot dot--yellow" />
        <span className="dot dot--green" />
        <div className="hero__mockup-url">portfolio.yourname.dev</div>
      </div>
      <div className="hero__mockup-code">
        <div className="code-line"><span className="ln">1</span><span className="c-comment">&lt;!-- My Portfolio Website --&gt;</span></div>
        <div className="code-line"><span className="ln">2</span><span className="c-tag">&lt;html</span> <span className="c-attr">lang</span>=<span className="c-val">"en"</span><span className="c-tag">&gt;</span></div>
        <div className="code-line"><span className="ln">3</span><span className="c-tag">&lt;head&gt;</span></div>
        <div className="code-line"><span className="ln">4</span><span className="c-indent"><span className="c-tag">&lt;title&gt;</span><span className="c-txt">Arjun Sharma — Dev</span><span className="c-tag">&lt;/title&gt;</span></span></div>
        <div className="code-line"><span className="ln">5</span><span className="c-tag">&lt;/head&gt;</span></div>
        <div className="code-line"><span className="ln">6</span><span className="c-tag">&lt;body&gt;</span></div>
        <div className="code-line"><span className="ln">7</span><span className="c-indent"><span className="c-tag">&lt;h1</span> <span className="c-attr">class</span>=<span className="c-val">"hero"</span><span className="c-tag">&gt;</span></span></div>
        <div className="code-line"><span className="ln">8</span><span className="c-indent2"><span className="c-txt">Hi, I'm Arjun. I build</span></span></div>
        <div className="code-line"><span className="ln">9</span><span className="c-indent2"><span className="c-txt">websites with AI. 🚀</span></span></div>
        <div className="code-line"><span className="ln">10</span><span className="c-indent"><span className="c-tag">&lt;/h1&gt;</span></span></div>
        <div className="code-line"><span className="ln">11</span><span className="c-indent"><span className="c-tag">&lt;section</span> <span className="c-attr">id</span>=<span className="c-val">"projects"</span><span className="c-tag">&gt;</span></span></div>
        <div className="code-line"><span className="ln">12</span><span className="c-indent2"><span className="c-comment">&lt;!-- 1 live project --&gt;</span></span></div>
        <div className="code-line"><span className="ln">13</span><span className="c-indent"><span className="c-tag">&lt;/section&gt;</span></span></div>
        <div className="code-line"><span className="ln">14</span><span className="c-tag">&lt;/body&gt;</span></div>
        <div className="code-line"><span className="ln">15</span><span className="c-tag">&lt;/html&gt;</span></div>
      </div>
    </div>
  );
}

function Hero() {
  const leftReveal  = useReveal();
  const rightReveal = useReveal();
  const statsReveal = useReveal();

  return (
    <section id="hero" className="hero" aria-label="Hero section">
      <div className="hero__glow hero__glow--top" aria-hidden="true" />
      <div className="hero__glow hero__glow--bottom" aria-hidden="true" />

      <div className="container hero__container">
        <div className="hero__grid">
          {/* Left Column */}
          <div ref={leftReveal.ref} className={`${leftReveal.revealClass} hero__left`}>
            <h1 className="hero__headline">
              Your Child Will Build{' '}
              <span className="hero__headline-gradient">Real Websites Using AI</span>
              {' '}— In Just 2 Hours
            </h1>
            <p className="hero__sub">
              A live, beginner-friendly program taught by a professional web developer.
              No prior experience needed. Students graduate with 1 real project in their portfolio.
            </p>
            <div className="hero__btns">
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

          {/* Right Column */}
          <div ref={rightReveal.ref} className={`${rightReveal.revealClass} hero__right`}>
            <CodeMockup />
          </div>
        </div>

        {/* Stats Bar */}
        <div ref={statsReveal.ref} className={`${statsReveal.revealClass} hero__stats`}>
          {HERO_STATS.map((stat, i) => (
            <React.Fragment key={stat.label}>
              <div className="hero__stat">
                <div className="hero__stat-num">{stat.num}</div>
                <div className="hero__stat-label">{stat.label}</div>
              </div>
              {i < HERO_STATS.length - 1 && (
                <div className="hero__stat-divider" aria-hidden="true" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
