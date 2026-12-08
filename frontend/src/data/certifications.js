/**
 * Certifications & Upcoming Credential Placeholders.
 *
 * HOW TO ATTACH AN EXISTING CERTIFICATE PDF OR IMAGE:
 * Option A (Recommended for PDFs or images in `public/certificates/`):
 *   1. Copy your file into `frontend/public/certificates/` (e.g., `python-essentials-2.pdf` or `aws-cert.png`).
 *   2. Set `certificateFile: '/certificates/python-essentials-2.pdf'` (or `'/certificates/aws-cert.png'`).
 *
 * Option B (For images imported from `src/assets/`):
 *   1. Put the image inside `frontend/src/assets/` and import it at the top:
 *      `import ciscoCertImg from '../assets/cisco-python.png';`
 *   2. Set `certificateFile: ciscoCertImg`.
 */
export const CERTIFICATIONS = [
  {
    id: 'cisco-python-essentials-2',
    title: 'Python Essentials 2',
    issuer: 'Cisco Networking Academy',
    completionDate: '25 Oct 2026',
    certificateId: '7afe18f4-3237-4c2a-b891-225f35301644',
    verificationUrl: 'https://www.netacad.com/certificates/?issuanceId=7afe18f4-3237-4c2a-b891-225f35301644',
    // Copy your Cisco PDF into `frontend/public/certificates/python-essentials-2.pdf`
    // and set this value to '/certificates/python-essentials-2.pdf' to enable the inline PDF viewer.
    certificateFile: '',
    description:
      'Completed Python Essentials 2 offered through the Cisco Networking Academy program (in collaboration with Python Institute), covering modules, packages, OOP, exceptions, and file processing.',
    isPlaceholder: false,
  },
  {
    id: 'future-cert-aiml',
    title: 'Upcoming AI & Machine Learning Certification',
    issuer: 'Future Certification Placeholder',
    completionDate: 'To Be Updated',
    certificateId: '',
    verificationUrl: '',
    certificateFile: '',
    description:
      'Reserved slot for an upcoming Artificial Intelligence or Machine Learning credential. Update this card in `src/data/certifications.js` upon completion.',
    isPlaceholder: true,
  },
  {
    id: 'future-cert-fullstack',
    title: 'Upcoming Full-Stack / Backend Certification',
    issuer: 'Future Certification Placeholder',
    completionDate: 'To Be Updated',
    certificateId: '',
    verificationUrl: '',
    certificateFile: '',
    description:
      'Reserved slot for future Spring Boot, FastAPI, or cloud/full-stack certifications as part of ongoing technical growth.',
    isPlaceholder: true,
  },
];
