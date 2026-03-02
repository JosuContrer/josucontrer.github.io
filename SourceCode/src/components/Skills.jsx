import React, { useEffect, useRef } from 'react';
import { skills } from '../data/skills';
import './Skills.css';

const CATEGORY_ICONS = {
  Languages: '< />',
  'Frameworks & Libraries': '⚛',
  'Cloud & DevOps': '☁',
  Tools: '⚙',
  Specializations: '★',
};

function SkillCard({ category, items, index }) {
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

  return (
    <div
      className="skill-card fade-in"
      ref={ref}
      style={{ transitionDelay: `${index * 0.08}s` }}
    >
      <div className="skill-card-header">
        <span className="skill-icon" aria-hidden="true">
          {CATEGORY_ICONS[category] ?? '#'}
        </span>
        <h3>{category}</h3>
      </div>
      <ul className="skill-list">
        {items.map((item) => (
          <li key={item} className="skill-tag">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-heading" data-number="02.">
          Skills &amp; Technologies
        </h2>
        <div className="skills-grid">
          {skills.map(({ category, items }, i) => (
            <SkillCard key={category} category={category} items={items} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
