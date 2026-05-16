// src/components/Sidebar.jsx
import React from 'react';
import { personal, languages, skills, hobbies } from '../data/resumeData';
import '../styles/Sidebar.less';

const Sidebar = () => (
  <aside className="sidebar">

    {/* ── Name ─────────────────────────── */}
    <div className="sidebar__name">
      <span className="first-name">{personal.firstName}</span>
      <span className="last-name">{personal.lastName}</span>
      <div className="name-divider" />
    </div>

    {/* ── Contact ──────────────────────── */}
    <div className="sidebar__section">
      <h2 className="sidebar__heading">Contact</h2>

      <div className="contact-item">
        <span className="contact-item__label">
          <i className="fas fa-mobile-alt" />
          Mobile
        </span>
        <span className="contact-item__value">{personal.mobile}</span>
      </div>

      <div className="contact-item">
        <span className="contact-item__label">
          <i className="fas fa-envelope" />
          Email
        </span>
        <a className="contact-item__value" href={`mailto:${personal.email}`}>
          {personal.email}
        </a>
      </div>
    </div>

    {/* ── Languages ────────────────────── */}
    <div className="sidebar__section">
      <h2 className="sidebar__heading">Languages</h2>
      <ul className="lang-list">
        {languages.map((lang) => (
          <li key={lang} className="lang-list__item">{lang}</li>
        ))}
      </ul>
    </div>

    {/* ── Skills ───────────────────────── */}
    <div className="sidebar__section">
      <h2 className="sidebar__heading">Professional Skills</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <span key={skill} className="skill-tag">{skill}</span>
        ))}
      </div>
    </div>

    {/* ── Hobbies ──────────────────────── */}
    <div className="sidebar__section">
      <h2 className="sidebar__heading">Hobbies</h2>
      {/* Add hobbies here when available */}
      <ul className="hobbies-list">
        {hobbies.map((hobby) => (
          <li key={hobby} className="hobbies-list__item">{hobby}</li>
        ))}
      </ul>
    </div>

  </aside>
);

export default Sidebar;
