import React, { useEffect, useRef } from 'react';
import { personalInfo } from '../data/personalInfo';
import profileImage from '../images/Me/funny.png';
import './About.css';

export default function About() {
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
    <section id="about">
      <div className="container">
        <h2 className="section-heading" data-number="01.">About Me</h2>

        <div className="about-grid fade-in" ref={ref}>
          {/* Text column */}
          <div className="about-text">
            {personalInfo.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}

            <div className="about-education">
              <h3 className="about-education-label">Education</h3>
              <div className="edu-item">
                <span className="edu-degree">M.S. Computer Science</span>
                <span className="edu-school">Worcester Polytechnic Institute (WPI)</span>
              </div>
              <div className="edu-item">
                <span className="edu-degree">B.Sc. Robotics &amp; Electrical Engineering</span>
                <span className="edu-school">Worcester Polytechnic Institute (WPI)</span>
              </div>
            </div>
          </div>

          {/* Image column */}
          <div className="about-image-wrap">
            <div className="about-image-frame">
              <img src={profileImage} alt="Josue Contreras" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
