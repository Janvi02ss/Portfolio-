import React, { useState, useEffect } from 'react';
import { initialPortfolioData } from './data/portfolioContent';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ProjectsPlaceholder from './components/ProjectsPlaceholder';
import Experience from './components/Experience';
import EducationAchievements from './components/EducationAchievements';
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
    <div className="min-h-screen flex flex-col bg-[#FAF7F4] dark:bg-[#131011] text-[#1E1A1B] dark:text-[#F6EFF1] transition-colors duration-300">
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About (includes compact "Skills I have" with tool logos + Polaroid Gallery at the end) */}
        <About />

        {/* 3. Selected Work (Vyaapaar Saathi Case Study) */}
        <ProjectsPlaceholder />

        {/* 4. Experience */}
        <Experience experiences={data.experience} />

        {/* 5. Education */}
        <EducationAchievements
          education={data.education}
          achievements={data.achievements}
        />

        {/* 6. Contact */}
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
