// src/components/Experience.jsx
import React from 'react';
import { experience } from '../data/resumeData';

const Experience = () => (
  <section className="section">
    <h2 className="section__heading">
      <i className="fas fa-briefcase" style={{ marginRight: 8, fontSize: '0.8em' }} />
      Experience
    </h2>

    {experience.map((job) => (
      <div key={job.company} className="company">
        <div className="company__header">
          <span className="company__name">{job.company}</span>
          <span className="company__period">
            <i className="fas fa-calendar-alt" style={{ marginRight: 5, fontSize: '0.85em' }} />
            {job.period}
          </span>
        </div>

        {job.roles.map((role) => (
          <div key={role.title} className="role">
            <div className="role__title">
              {role.title}
              {role.note && <span className="role__note">{role.note}</span>}
            </div>
            <p className="role__desc">{role.description}</p>
          </div>
        ))}
      </div>
    ))}
  </section>
);

export default Experience;
