import React, { useEffect, useState } from 'react';
import { personalInfo } from '../data/personalInfo';
import './Hero.css';

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const scrollToProjects = (e) => {
    e.preventDefault();
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      <div className={`hero-content${visible ? ' hero-content--visible' : ''}`}>
        <p className="hero-greeting">Hi, my name is</p>
        <h1 className="hero-name">{personalInfo.name}.</h1>
        <h2 className="hero-tagline">{personalInfo.tagline}</h2>
        <p className="hero-description">{personalInfo.bio[0]}</p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary" onClick={scrollToProjects}>
            See My Work
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="btn btn-secondary"
          >
            Contact Me
          </a>
        </div>

        <div className="hero-scroll-hint" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
