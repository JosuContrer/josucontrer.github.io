import React, { useEffect, useRef } from 'react';
import { workExperience, leadership } from '../data/experience';
import './Experience.css';

function ExperienceCard({ item }) {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.classList.add('visible');
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const title  = item.role || item.company;
  const source = item.company || item.organization;

  return (
    <div className="exp-card fade-in" ref={ref}>
      <div className="exp-dot" aria-hidden="true" />

      <div className="exp-body">
        {/* Header */}
        <div className="exp-header">
          <div>
            <h3 className="exp-title">{title}</h3>
            <span className="exp-source">{source}</span>
          </div>
          <div className="exp-badges">
            {item.period && <span className="exp-period">{item.period}</span>}
            {item.award  && (
              <span className="exp-award">&#x1F3C6; {item.award}</span>
            )}
          </div>
        </div>

        {/* Bullets */}
        <ul className="exp-bullets">
          {item.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>

        {/* Links */}
        {(item.videoLink || item.portfolioLink) && (
          <div className="exp-links">
            {item.videoLink && (
              <a
                href={item.videoLink}
                target="_blank"
                rel="noreferrer"
                className="exp-link"
              >
                &#9654; Demo Video
              </a>
            )}
            {item.portfolioLink && (
              <a
                href={item.portfolioLink}
                target="_blank"
                rel="noreferrer"
                className="exp-link"
              >
                &#128193; Portfolio
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function TimelineSection({ title, items }) {
  return (
    <div className="timeline-section">
      <h3 className="timeline-label">{title}</h3>
      <div className="timeline">
        {items.map((item) => (
          <ExperienceCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <h2 className="section-heading" data-number="03.">Experience</h2>

        <TimelineSection title="Research &amp; Work" items={workExperience} />
        <TimelineSection title="Leadership"           items={leadership}      />
      </div>
    </section>
  );
}
