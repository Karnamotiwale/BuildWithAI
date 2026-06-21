import React from 'react';
import { FOOTER_NAV, FOOTER_LEGAL, SOCIAL_LINKS } from '../../constants/data';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__grid">
          {/* Column 1: Brand */}
          <div className="footer__col footer__col--brand">
            <div className="footer__logo">
              BuildWith<span className="footer__logo-dot">.</span>AI
            </div>
            <p className="footer__tagline">
              Professional web development skills for the next generation.
            </p>
            <div className="footer__socials" aria-label="Social media links">
            </div>
          </div>

          {/* Column 2: Program links */}
          <div className="footer__col">
            <div className="footer__col-title">Program</div>
            <ul className="footer__links">
              {FOOTER_NAV.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="footer__link">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal + Contact */}
          <div className="footer__col">
            <div className="footer__col-title">Contact</div>
            <ul className="footer__links">
              <li>
                <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noopener noreferrer" className="footer__link">
                  WhatsApp: +91 7756018492
                </a>
              </li>
              <li>
                <a href="mailto:hello@buildwithai.in" className="footer__link">
                  learn.nextgenacademy@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          © 2025 BuildWithAI · All rights reserved · Made in India 🇮🇳
        </div>
      </div>
    </footer>
  );
}

export default Footer;
