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
    <div className="min-h-screen flex flex-col bg-[#FAFAF9] text-[#0F172A] font-sans selection:bg-purple-100 selection:text-purple-900">
      {/* 1. Header Navigation with Section Highlights & Resume PDF */}
      <Header />

      <main className="flex-1">
        {/* 2. Hero Section: Refined Portrait, Animated Cursor, Workspace Artifacts, Balanced Typography & Curious About */}
        <Hero />

        {/* 3. About Me Section: FigJam Progressive Typewriter Quote & Interactive Skills Orbit */}
        <About quote={data.about.quote} />

        {/* 4. Work Experience Section: Clean Editorial Timeline without Warnings */}
        <Experience experiences={data.experience} />

        {/* 5. Education & Leadership Section: Actual Credentials without High School or Reference Labels */}
        <EducationAchievements
          education={data.education}
          achievements={data.achievements}
        />

        {/* 6. Selected Work Section: Disciplined Project Grid & Destination Links */}
        <ProjectsPlaceholder />

        {/* 7. Contact Section: Editorial Intro Quote, Direct Contact Channels & Copy Toast */}
        <Contact />
      </main>

      {/* 8. Footer: Back-to-top & Verified Links */}
      <Footer />
    </div>
  );
}

export default App;
