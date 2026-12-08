import talenthubImg from '../assets/project-talenthub.svg';
import placementImg from '../assets/project-placement.svg';
import aimlImg from '../assets/project-aiml.svg';

/**
 * Filter categories displayed above the Projects grid.
 */
export const PROJECT_CATEGORIES = [
  'All',
  'Full-Stack',
  'AI & ML',
];

/**
 * Portfolio projects array.
 *
 * HOW TO ADD A NEW AI/ML OR FULL-STACK PROJECT LATER:
 * 1. Import a screenshot or SVG thumbnail at the top of this file (or place an image in `src/assets/`).
 * 2. Copy the template object below and append it to `PROJECTS`:
 *    {
 *      id: 'unique-project-slug',
 *      title: 'Your Project Title',
 *      category: 'AI & ML', // Must match one of PROJECT_CATEGORIES
 *      description: 'Short 1-2 sentence summary shown on the project card.',
 *      longDescription: 'Detailed explanation shown inside the View Details modal.',
 *      highlights: ['Feature or technical insight 1', 'Feature or technical insight 2'],
 *      technologies: ['Python', 'FastAPI', 'React'],
 *      image: aimlImg,
 *      githubUrl: 'https://github.com/your-username/your-repo',
 *      demoUrl: 'https://your-live-demo-url.com',
 *      isPlaceholderSlot: false,
 *    }
 */
export const PROJECTS = [
  {
    id: 'talenthub',
    title: 'TalentHub – Digital Student Showcase',
    category: 'Full-Stack',
    description:
      'A digital student showcase platform designed to present student profiles, skills, and project portfolios in a clean, discoverable format.',
    longDescription:
      'TalentHub – Digital Student Showcase focuses on giving students a structured space to organize their technical background, showcase projects, and share their learning progress with peers and mentors through an intuitive web interface.',
    highlights: [
      'Structured presentation of student profiles, skills, and project cards.',
      'Responsive UI layout built for desktop, tablet, and mobile screens.',
      'Modular component structure designed for easy content updates.',
    ],
    technologies: ['React', 'JavaScript', 'HTML5', 'CSS3'],
    image: talenthubImg,
    githubUrl: '',
    demoUrl: '',
    isPlaceholderSlot: false,
  },
  {
    id: 'placement-prep-portal',
    title: 'Placement Preparation Portal',
    category: 'Full-Stack',
    description:
      'A student-centric preparation portal organizing placement readiness resources, technical interview topics, and Data Structures & Algorithms practice.',
    longDescription:
      'The Placement Preparation Portal streamlines how engineering students approach campus placement readiness by grouping core CS topics, DSA study workflows, and structured preparation checkpoints in one accessible portal.',
    highlights: [
      'Organized topic-wise navigation for DSA and placement fundamentals.',
      'Clean UI tailored to focused study sessions and progress tracking.',
      'Designed around practical student preparation workflows.',
    ],
    technologies: ['React', 'JavaScript', 'HTML5', 'CSS3', 'DSA'],
    image: placementImg,
    githubUrl: '',
    demoUrl: '',
    isPlaceholderSlot: false,
  },
  {
    id: 'aiml-projects-slot',
    title: 'AI/ML Projects (Expanding Track)',
    category: 'AI & ML',
    description:
      'Dedicated portfolio showcase slot for upcoming Artificial Intelligence and Machine Learning projects as new models and applications are published.',
    longDescription:
      'As a 2nd-year B.Tech CSE (AI & ML) student and InAmigos Foundation AI & ML intern, this extensible section is ready to showcase upcoming Python machine learning experiments, intelligent APIs, and applied AI applications.',
    highlights: [
      'Modular `src/data/projects.js` schema allows adding new AI/ML cards in under a minute.',
      'Focused on Python, Machine Learning foundations, and FastAPI integration.',
    ],
    technologies: ['Python', 'AI & ML', 'FastAPI (Learning)'],
    image: aimlImg,
    githubUrl: '',
    demoUrl: '',
    isPlaceholderSlot: true,
  },
];
