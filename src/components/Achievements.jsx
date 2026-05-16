// src/components/Achievements.jsx
import React from 'react';
import { achievements } from '../data/resumeData';

const Achievements = () => (
  <section className="section">
    <h2 className="section__heading">
      <i className="fas fa-trophy" style={{ marginRight: 8, fontSize: '0.8em' }} />
      Achievements
    </h2>

    <ul className="achievement-list">
      {achievements.map((item, i) => (
        <li key={i} className="achievement-list__item">{item}</li>
      ))}
    </ul>
  </section>
);

export default Achievements;
