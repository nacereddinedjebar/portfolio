import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ConfigOpsSection } from './components/ConfigOpsSection';
import { ScriptsSection } from './components/ScriptsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { GitHubSection } from './components/GitHubSection';
import { ResumeContactSection } from './components/ResumeContactSection';
import { Footer } from './components/Footer';
import { MobileSectionsProvider, MobileSectionsToolbar } from './context/MobileSectionsContext';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = localStorage.getItem('nd-portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('nd-portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <MobileSectionsProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#040711] dark:text-slate-100">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <HeroSection />
          <MobileSectionsToolbar />
          <AboutSection />
          <AchievementsSection />
          <ConfigOpsSection />
          <ScriptsSection />
          <CertificationsSection />
          <SkillsSection />
          <ProjectsSection />
          <GitHubSection />
          <ResumeContactSection />
        </main>
        <Footer />
      </div>
    </MobileSectionsProvider>
  );
}

export default App;
