import React, { useState, useEffect } from 'react';
import { initialPortfolioData } from './data/portfolioContent';
import Header from './components/Header';
import Hero from './components/Hero';
import DesignCraftSection from './components/DesignCraftSection';
import About from './components/About';
import Experience from './components/Experience';
import EducationAchievements from './components/EducationAchievements';
import ProjectsPlaceholder from './components/ProjectsPlaceholder';
import Contact from './components/Contact';
import Footer from './components/Footer';

export function App() {
  const [data] = useState(initialPortfolioData);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('janvi-theme', theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9] dark:bg-[#090B11] text-[#111827] dark:text-[#F3F4F6] transition-colors duration-300">
      {/* 1. Floating Header with Rolling Nav Links, Light/Dark Switch & Resume */}
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="flex-1">
        {/* 2. Split-Screen Editorial Hero with Portrait, IST Live Time & Location, and Studio Artifacts */}
        <Hero />

        {/* 3. Dedicated UI, UX & Digital Experiences Section with Custom SVG Infographics & Icons */}
        <DesignCraftSection />

        {/* 4. About Me Section: FigJam Progressive Typewriter Quote & Dual-Theme Orbital Skills */}
        <About quote={data.about.quote} />

        {/* 5. Work Experience Section: Clean Editorial Timeline */}
        <Experience experiences={data.experience} />

        {/* 6. Education & Leadership Section: Editorial Serif Fonts & Studio Architecture Backdrop */}
        <EducationAchievements
          education={data.education}
          achievements={data.achievements}
        />

        {/* 7. Check Out My Work Section: Tactile Layered Showcase Card & Behance Link */}
        <ProjectsPlaceholder />

        {/* 8. Contact Section: Editorial Intro & Verified Direct Channels */}
        <Contact />
      </main>

      {/* 9. Footer: Live IST Time & Location, Interactive Design Note & Back-to-Top */}
      <Footer />
    </div>
  );
}

export default App;
