import React, { useState } from 'react';
import { initialPortfolioData } from './data/portfolioContent';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import EducationAchievements from './components/EducationAchievements';
import ProjectsPlaceholder from './components/ProjectsPlaceholder';
import Contact from './components/Contact';
import Footer from './components/Footer';

export function App() {
  const [data] = useState(initialPortfolioData);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] font-sans selection:bg-purple-100 selection:text-purple-900">
      {/* Navigation Header with Resume button and Contact link */}
      <Header />

      <main className="flex-1">
        {/* 1. Hero with centered portrait, waving hand animation, UI/UX code badge, and moving interactive toolkit */}
        <Hero />

        {/* 2. About Me Section (Colorful, highlighted, UI/UX & Graphic design pillars) */}
        <About
          quote={data.about.quote}
          paragraphs={data.about.paragraphs}
        />

        {/* 3. Work Experience (All 3 experiences) */}
        <Experience experiences={data.experience} />

        {/* 4. Education & Achievements */}
        <EducationAchievements
          education={data.education}
          achievements={data.achievements}
        />

        {/* 5. Selected Work (Projects coming soon placeholder) */}
        <ProjectsPlaceholder />

        {/* 6. Contact Section (Direct contact channels only, animated cards, resume download, revived per user request) */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
