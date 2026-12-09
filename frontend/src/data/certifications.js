/**
 * Certifications & Upcoming Credential Placeholders.
 *
 * HOW TO ATTACH AN EXISTING CERTIFICATE PDF OR IMAGE:
 * Option A (Files inside `frontend/public/certificates/`):
 *   Set `certificateFile: '/certificates/your-file.pdf'` (or `.jpg`/`.png`).
 *
 * Option B (Images imported from `frontend/src/assets/`):
 *   Import the image at the top and assign `certificateFile: importedImg`.
 */
export const CERTIFICATIONS = [
  {
    id: 'cisco-python-essentials-2',
    title: 'Python Essentials 2',
    issuer: 'Cisco Networking Academy',
    completionDate: '25 Oct 2026',
    certificateId: '7afe18f4-3237-4c2a-b891-225f35301644',
    verificationUrl: '',
    certificateFile: '/certificates/python-essentials-2.pdf',
    description:
      'Completed Python Essentials 2 offered through the Cisco Networking Academy program (Python Institute), covering modules, packages, OOP, exceptions, and file processing.',
    isPlaceholder: false,
  },
  {
    id: 'cisco-python-essentials-1',
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy',
    completionDate: '01 Oct 2026',
    certificateId: '4b11cc58-382c-44f3-82cf-4a143399227f',
    verificationUrl: '',
    certificateFile: '/certificates/python-essentials-1.pdf',
    description:
      'Completed Python Essentials 1 offered through the Cisco Networking Academy program, covering Python syntax, data types, control flow, functions, and data collections.',
    isPlaceholder: false,
  },
  {
    id: 'inamigos-aiml-internship-cert',
    title: 'AI Machine Learning Internship',
    issuer: 'InAmigos Foundation',
    completionDate: '04 Sep 2026 – 19 Sep 2026',
    certificateId: 'Regd: U85300CT2020NPL010641',
    verificationUrl: '',
    certificateFile: '/certificates/inamigos-internship.pdf',
    description:
      'Certificate of Internship awarded by InAmigos Foundation acknowledging successful completion of the Artificial Intelligence & Machine Learning Internship (issued 30 Sep 2026).',
    isPlaceholder: false,
  },
  {
    id: 'tcs-ion-career-edge',
    title: 'TCS iON Career Edge – Young Professional',
    issuer: 'TCS iON (Tata Consultancy Services)',
    completionDate: '04 Aug 2026 (21 Jul – 04 Aug 2026)',
    certificateId: '272697-33053376-1016',
    verificationUrl: '',
    certificateFile: '/certificates/tcs-ion-career-edge.jpg',
    description:
      'Certificate of Achievement covering communication, soft skills, presentation, interview skills, problem-solving mindset, IT foundational skills, and an overview of AI.',
    isPlaceholder: false,
  },
  {
    id: 'nptel-incubation-entrepreneurship',
    title: 'Understanding Incubation and Entrepreneurship (Elite)',
    issuer: 'NPTEL • IIT Bombay (SWAYAM)',
    completionDate: 'Jan – Apr 2026 (12-week course)',
    certificateId: 'NPTEL26DE06S356203742',
    verificationUrl: '',
    certificateFile: '/certificates/nptel-incubation-entrepreneurship.pdf',
    description:
      'Earned Elite NPTEL Online Certification from IIT Bombay with a consolidated score of 75% (Online Assignments: 24.38/25, Proctored Exam: 51/75; 4 credits recommended).',
    isPlaceholder: false,
  },
  {
    id: 'future-cert-slot',
    title: 'Upcoming Certification Placeholder',
    issuer: 'Future Certification Slot',
    completionDate: 'To Be Updated',
    certificateId: '',
    verificationUrl: '',
    certificateFile: '',
    description:
      'Reserved slot for future AI/ML, Spring Boot, or FastAPI certifications. Edit `src/data/certifications.js` to add new credentials anytime.',
    isPlaceholder: true,
  },
];
