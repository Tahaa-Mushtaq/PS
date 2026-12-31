import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app-root">
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        personalInfo={portfolioData.personalInfo}
      />
      <main>
        <Hero personalInfo={portfolioData.personalInfo} />
        <About
          personalInfo={portfolioData.personalInfo}
          stats={portfolioData.stats}
        />
        <Skills skillCategories={portfolioData.skillCategories} />
        <Projects projects={portfolioData.projects} />
        <Experience experiences={portfolioData.experiences} />
        <Education
          education={portfolioData.education}
          certifications={portfolioData.certifications}
          academicInterests={portfolioData.academicInterests}
        />
        <Contact personalInfo={portfolioData.personalInfo} />
      </main>
      <Footer personalInfo={portfolioData.personalInfo} />
      <BackToTop />
    </div>
  );
}
