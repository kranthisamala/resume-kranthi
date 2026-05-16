// src/App.jsx
import React from 'react';
import Sidebar from './components/Sidebar';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import { summary } from './data/resumeData';
import './styles/global.less';
import './styles/Page.less';
import './styles/Main.less';

const App = () => (
  <div className="page">
    <Sidebar />

    <main className="main">
      {/* Summary */}
      <p className="summary">{summary}</p>

      <Experience />
      <Education />
      <Projects />
      <Achievements />
    </main>
  </div>
);

export default App;
