// src/components/Projects.jsx
import React from 'react';
import { projects } from '../data/resumeData';

const Projects = () => (
  <section className="section">
    <h2 className="section__heading">
      <i className="fas fa-code" style={{ marginRight: 8, fontSize: '0.8em' }} />
      Academic Projects
    </h2>

    {projects.map((proj) => (
      <div key={proj.title} className="project">
        <div className="project__title">{proj.title}</div>
        <p className="project__desc">{proj.description}</p>
      </div>
    ))}
  </section>
);

export default Projects;
