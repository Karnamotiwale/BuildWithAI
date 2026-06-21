import React, { useState, useEffect } from 'react';
import { ENROLLMENT_FORM_URL } from '../../constants/data';
import './Navbar.css';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="navbar__inner">
        <div className="navbar__logo">
          BuildWith<span className="navbar__logo-dot">.</span>AI
        </div>
        <a
          href={ENROLLMENT_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="navbar__cta btn btn--orange"
          aria-label="Reserve your seat for ₹199"
        >
          Reserve Seat — ₹199
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
