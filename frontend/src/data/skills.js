/**
 * Categorized technical skills without invented numeric proficiency bars.
 */
export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for problem-solving, coursework, and software development.',
    iconName: 'Code2',
    accent: 'from-blue-600 to-indigo-600',
    items: [
      { name: 'Python' },
      { name: 'Java' },
      { name: 'C++' },
      { name: 'JavaScript' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Building clean, responsive, and interactive user interfaces.',
    iconName: 'Layout',
    accent: 'from-indigo-600 to-purple-600',
    items: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'React.js' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    subtitle: 'Server-side engineering, RESTful APIs, and relational databases.',
    iconName: 'Server',
    accent: 'from-blue-700 to-cyan-600',
    items: [
      { name: 'Java' },
      { name: 'Spring Boot' },
      { name: 'REST APIs' },
      { name: 'MySQL' },
      { name: 'PostgreSQL' },
      { name: 'Python FastAPI', status: 'Learning' },
    ],
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning',
    subtitle: 'Core specialization and academic focus in intelligent systems.',
    iconName: 'BrainCircuit',
    accent: 'from-purple-600 to-blue-600',
    items: [
      { name: 'Artificial Intelligence' },
      { name: 'Machine Learning' },
      { name: 'Data Structures & Algorithms' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Everyday development environment, styling, and version control workflow.',
    iconName: 'Wrench',
    accent: 'from-slate-800 to-blue-700',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'VS Code' },
      { name: 'Tailwind CSS' },
      { name: 'Vite' },
    ],
  },
];
