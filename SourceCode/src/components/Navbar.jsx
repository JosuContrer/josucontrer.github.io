import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/personalInfo';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Contact',    href: '#contact' },
];

function scrollTo(href) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e) => {
      if (!e.target.closest('.navbar-content') && !e.target.closest('.mobile-menu')) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [menuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollTo(href);
  };

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} aria-label="Main navigation">
      <div className="navbar-content">
        {/* Logo */}
        <a
          className="navbar-logo"
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          aria-label="Home"
        >
          {personalInfo.initials}
        </a>

        {/* Desktop links */}
        <ul className="navbar-links">
          {NAV_LINKS.map(({ label, href }, i) => (
            <li key={href}>
              <a
                href={href}
                className="navbar-link"
                onClick={(e) => handleNavClick(e, href)}
              >
                <span className="link-num">0{i + 1}.</span> {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${personalInfo.email}`}
              className="btn btn-primary navbar-cta"
            >
              Get In Touch
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className={`hamburger${menuOpen ? ' hamburger--open' : ''}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile slide-in menu */}
      <div className={`mobile-menu${menuOpen ? ' mobile-menu--open' : ''}`} aria-hidden={!menuOpen}>
        <ul>
          {NAV_LINKS.map(({ label, href }, i) => (
            <li key={href}>
              <a href={href} onClick={(e) => handleNavClick(e, href)}>
                <span className="link-num">0{i + 1}.</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={`mailto:${personalInfo.email}`}
          className="btn btn-primary mobile-cta"
        >
          Get In Touch
        </a>
      </div>
    </nav>
  );
}
