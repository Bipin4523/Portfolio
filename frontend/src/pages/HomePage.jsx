import AboutSection from '../components/AboutSection';
import CertificationsSection from '../components/CertificationsSection';
import ContactSection from '../components/ContactSection';
import ExperienceSection from '../components/ExperienceSection';
import HeroSection from '../components/HeroSection';
import ProjectsSection from '../components/ProjectsSection';
import SkillsSection from '../components/SkillsSection';

/**
 * Primary landing page composing all portfolio sections in order.
 */
export default function HomePage({ onNotify }) {
  return (
    <main>
      <HeroSection onNotify={onNotify} />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection onNotify={onNotify} />
      <ExperienceSection />
      <CertificationsSection onNotify={onNotify} />
      <ContactSection onNotify={onNotify} />
    </main>
  );
}
