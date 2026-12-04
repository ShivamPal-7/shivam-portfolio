// All visible content lives here. Edit this file to update the site.

export const profile = {
  name: 'Shivam Pal',
  role: 'Full stack developer in training',
  location: 'Mumbai, India',
  intro:
    "I'm a third-year BCS student at the University of Mumbai. I build web apps with React, Node and MongoDB, and I like understanding how things work underneath, from sorting algorithms to face recognition.",
  email: 'palshivam9867@gmail.com',
  github: 'https://github.com/ShivamPal-7',
  linkedin: 'https://www.linkedin.com/in/shivam-pal-621767394',
};

// `icon` must match a key in PROJECT_ICONS (src/icons.js).
// Add a { label, url } entry to `links` when a project has a live demo.
export const projects = [
  {
    title: 'Algorithm Visualizer',
    icon: 'bars',
    description:
      'Animates six sorting algorithms and two searches step by step, with live comparison and swap counts and the complexity of each one.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/ShivamPal-7/algorithm-visualizer',
    links: [],
  },
  {
    title: 'Smart Attendance System',
    icon: 'face',
    description:
      'Recognises faces through a webcam and logs attendance with a timestamp in a SQL database, so nobody has to call out a roll.',
    stack: ['Python', 'OpenCV', 'SQL'],
    github: 'https://github.com/ShivamPal-7/Smart-Attendance-System-Using-Face-Recognition',
    links: [
      {
        label: 'Project page',
        url: 'https://shivampal-7.github.io/Smart-Attendance-System-Using-Face-Recognition/',
      },
    ],
  },
  {
    title: 'Namma Bhashe',
    icon: 'globe',
    description:
      'A web platform for local-language learning resources, built with my group for a Community Engagement Project at college.',
    stack: ['HTML'],
    github: 'https://github.com/ShivamPal-7/namma-bhashe-cep',
    links: [],
  },
];

// Skill names must match keys in TECH_ICONS (src/icons.js).
export const skills = [
  { group: 'Languages', items: ['C++', 'Python', 'Java', 'JavaScript', 'SQL'] },
  { group: 'Web', items: ['HTML5', 'CSS3', 'React', 'Node.js', 'Express'] },
  { group: 'Databases', items: ['MongoDB', 'MySQL'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Linux', 'OpenCV'] },
];

// Newest first. `type` is either 'work' or 'education'.
export const journey = [
  {
    type: 'work',
    when: 'Jul 2026 to Oct 2026',
    title: 'Service Associate',
    place: 'Vikas Winding Works, Thane',
    detail:
      'Processed warranty claims for pump brands including KSB, Crompton, Kirloskar, CG and Silver, and prepared billing and quotations for customers.',
  },
  {
    type: 'work',
    when: 'Apr 2026 to Jun 2026',
    title: 'Full Stack Web Development Intern',
    place: 'NPC Global Private Limited, Mumbai',
    detail:
      'Designed and built a full-stack web application with React.js, JavaScript, HTML/CSS and Python/Node.js, connected to a database.',
  },
  {
    type: 'education',
    when: '2024 to 2027 (expected)',
    title: 'Bachelor of Science in Computer Science',
    place: 'University of Mumbai',
    detail:
      'Data structures and algorithms, object-oriented programming, databases, web development and software engineering.',
    ongoing: true,
  },
];
