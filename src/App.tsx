import React, { useState, useEffect, useCallback } from 'react';
import { initialPortfolioData } from './data/portfolioContent';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ProjectsPlaceholder from './components/ProjectsPlaceholder';
import FreelanceProjectsPage from './components/FreelanceProjectsPage';
import VyaapaarSaathiModal from './components/VyaapaarSaathiModal';
import MIndicatorPage from './components/MIndicatorPage';
import Experience from './components/Experience';
import EducationAchievements from './components/EducationAchievements';
import MentorFeedback from './components/MentorFeedback';
import Contact from './components/Contact';
import Footer from './components/Footer';

const FREELANCE_ROUTE = '/work/freelance-projects';
const VYAAPAAR_ROUTE = '/work/vyaapaar-saathi';
const MINDICATOR_ROUTE = '/work/m-indicator';

function normalizePath(pathname: string): string {
  return pathname.length > 1 && pathname.endsWith('/')
    ? pathname.slice(0, -1)
    : pathname;
}

export function App() {
  const [data] = useState(initialPortfolioData);
  const [route, setRoute] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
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

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const openFreelanceRoute = useCallback(() => {
    if (typeof window !== 'undefined' && normalizePath(window.location.pathname) !== FREELANCE_ROUTE) {
      window.history.pushState({}, '', FREELANCE_ROUTE);
    }
    setRoute(FREELANCE_ROUTE);
  }, []);

  const openVyaapaarRoute = useCallback(() => {
    if (typeof window !== 'undefined' && normalizePath(window.location.pathname) !== VYAAPAAR_ROUTE) {
      window.history.pushState({}, '', VYAAPAAR_ROUTE);
    }
    setRoute(VYAAPAAR_ROUTE);
  }, []);

  const openMIndicatorRoute = useCallback(() => {
    if (typeof window !== 'undefined' && normalizePath(window.location.pathname) !== MINDICATOR_ROUTE) {
      window.history.pushState({}, '', MINDICATOR_ROUTE);
    }
    setRoute(MINDICATOR_ROUTE);
  }, []);

  const backToWork = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/#projects');
    }
    setRoute('/');
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const el = document.getElementById('projects');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    });
  }, []);

  if (route === VYAAPAAR_ROUTE) {
    return (
      <VyaapaarSaathiModal
        onBack={backToWork}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }

  if (route === MINDICATOR_ROUTE) {
    return (
      <MIndicatorPage
        onBack={backToWork}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }

  if (route === FREELANCE_ROUTE && data.freelance.visible) {
    return (
      <FreelanceProjectsPage
        freelance={data.freelance}
        onBack={backToWork}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F4] dark:bg-[#131011] text-[#1E1A1B] dark:text-[#F6EFF1] transition-colors duration-300">
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="flex-1">
        {/* 1. Combined Introduction & Skills */}
        <Hero />

        {/* 2. Selected Work (Vyaapaar Saathi + M-Indicator + Graphic Design Projects) */}
        <ProjectsPlaceholder
          projects={data.projects}
          freelance={data.freelance}
          onOpenFreelance={openFreelanceRoute}
          onOpenVyaapaarSaathi={openVyaapaarRoute}
          onOpenMIndicator={openMIndicatorRoute}
        />

        {/* 3. Personal Gallery (The moments that have made me.) */}
        <About />

        {/* 4. Experience (with locations) */}
        <Experience experiences={data.experience} />

        {/* 5. Education (Leadership removed) */}
        <EducationAchievements education={data.education} />

        {/* 6. Mentor Feedback (scrolls continuously above Contact, no nav link) */}
        <MentorFeedback />

        {/* 7. Contact */}
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
