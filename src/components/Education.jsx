// src/components/Education.jsx
import React from 'react';
import { education } from '../data/resumeData';

const Education = () => (
  <section className="section">
    <h2 className="section__heading">
      <i className="fas fa-graduation-cap" style={{ marginRight: 8, fontSize: '0.8em' }} />
      Education
    </h2>

    <div className="edu-grid">
      {education.map((edu) => (
        <div key={edu.institution} className="edu-card">
          <div className="edu-card__header">
            <span className="edu-card__institution">{edu.institution}</span>
            <span className="edu-card__score">{edu.score}</span>
          </div>
          {edu.degree && (
            <span className="edu-card__degree">{edu.degree}</span>
          )}
          <p className="edu-card__desc">{edu.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Education;
