// src/data/resumeData.js
// ─────────────────────────────────────────────────────────
// Single source of truth. Edit this file to update content.
// ─────────────────────────────────────────────────────────

export const personal = {
  firstName: 'KRANTHI',
  lastName: 'SAMALA',
  mobile: '+91-8523826714',
  email: 'samalakranthi1994@gmail.com',
};

export const summary =
  'Highly skilled Web Developer with 9+ years of experience crafting innovative web solutions. ' +
  'Proven ability to develop clean, efficient, and maintainable code while rapidly adapting to ' +
  'emerging technologies. Recognized for dedication and skill in delivering high-quality work.';

export const experience = [
  {
    company: 'OpenText',
    period: '2025 - ongoing',
    roles: [
      {
        title: 'React Developer',
        note: null,
        description:
          'Working on migration of desktop features to a web client. Led the development of eSign, ' +
          'a new feature in ALM that introduces an approval mechanism for all entities.',
      },
      {
        title: 'Codesmith',
        note: '(Hackathon → Production)',
        description:
          'Co-created Codesmith, a tool that automates the generation of customization code, ' +
          'originally built as a hackathon project. The tool gained traction internally and was ' +
          'subsequently productionized by the team.',
      },
    ],
  },
  {
    company: 'Worksoft, Inc',
    period: '2019 - 2025',
    roles: [
      {
        title: 'Browser Extension Developer',
        note: null,
        description:
          'Developed a browser-based test automation tool capable of recording and replaying complex ' +
          'user interactions on Chrome and Mozilla. Built on top of Sidexx, the tool offers robust ' +
          'features for creating and executing test scripts by converting recorded interactions into ' +
          'reusable scripts.',
      },
      {
        title: 'Angular Migration',
        note: '(From scratch)',
        description:
          'Built a complex Angular 9 application from the ground up using TypeScript, delivering a ' +
          'robust and scalable solution. Created over 20 custom components and effectively integrated ' +
          'Angular Material for a consistent UI. Leveraged observables and RxJS to manage asynchronous ' +
          'data streams efficiently. Optimized application performance by implementing custom pipes, ' +
          'directives and change detection strategies. Led a team of 5 UI developers.',
      },
      {
        title: 'Reporting Tool',
        note: '(From scratch)',
        description:
          'Developed a report generation tool for test-results. Led the design and implementation of ' +
          'the project structure, creating foundational POCs to validate technical feasibility. Actively ' +
          'participated in research spikes to identify optimal tooling for efficient report generation. ' +
          'Built using Angular 18 and .Net with PrimeNG.',
      },
    ],
  },
  {
    company: 'Securifi Embedded Systems Pvt. Ltd.',
    period: '2016 - 2019',
    roles: [
      {
        title: 'Web Designer',
        note: '(Designed Web UI)',
        description:
          'Developed local web UI for the Almond Home Automation Hub with an interactive design to ' +
          'control smart devices. Focused on making the website easy to understand, responsive, ' +
          'lightweight, and less dependent on third-party libraries.',
      },
      {
        title: 'Domain Admin',
        note: '(Administrator for Website)',
        description:
          'Been an administrator for a series of websites related to Securifi built on the WordPress ' +
          'platform. Developed domain-specific features for internal use. Experienced in Hooks and ' +
          'Filters and creating plugins for WordPress.',
      },
      {
        title: 'iOS App Developer',
        note: '(Developed Almond App)',
        description:
          'Implemented many features focused on controlling IoT devices over the cloud. Improved UI/UX ' +
          'design of the App. Integrated payment features for subscriptions. Used socket connections and ' +
          'HTTP requests along with third-party pod libraries. Worked with FFmpeg libraries for playing ' +
          'live streams from IP cameras.',
      },
    ],
  },
];

export const education = [
  {
    institution: 'Vardhaman College of Engineering',
    degree: 'Information Technology',
    score: 'CGPA 79%',
    description:
      'Multiple accomplishments including designing a website for TAIT (Technical Association of IT), ' +
      'a website to promote the Technical Fest of the college, and created ICIT (Innovative Club of IT).',
  },
  {
    institution: 'Jawahar Navodaya Vidyalaya (CBSE)',
    degree: null,
    score: '10th: 7.8  |  12th: 76%',
    description:
      'Completed higher education in a reputed central government school with decent academic scores. ' +
      'Participated in both academic and extracurricular activities. Served as captain for Nilgiri ' +
      'group and led the scouts team.',
  },
];

export const projects = [
  {
    title: 'Watchdog',
    description:
      'An employee monitoring system consisting of a login portal that monitors user actions and takes ' +
      'regular screenshots of the user workspace. Prepares consolidated graphs useful for employee analysis.',
  },
  {
    title: 'TAIT Social Network',
    description:
      'A social networking site with all basic features like creating posts, chatting, and viewing ' +
      "others' profiles. Featured a friend recommendation system using basic NLP (natural language " +
      'processing) to relate similar interests and generate recommendations.',
  },
];

export const achievements = [
  'Developed site for TAIT (Technical Association of IT).',
  'Developed site to promote Technical Fest of Vardhaman College.',
  'Won second prize in coding competition at the Technical Fest.',
  'Got first place in intra-department coding competition.',
  'Attained Rajya Puraskar for contribution as a Scout.',
];

export const skills = [
  'React',  'Angular', 
  'HTML 5', 'CSS','TypeScript', 'JavaScript', 'jQuery', 'RTK',
  '.Net', 'SQL',
  'Figma','Photoshop', 'Illustrator', 
];

export const languages = ['English', 'Hindi', 'Telugu'];

export const hobbies = ['Reading', 'Photography', 'Travelling'];
