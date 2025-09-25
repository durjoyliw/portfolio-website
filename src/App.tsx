import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Feed from './components/Feed';
import Footer from './components/Footer';
import { useDarkMode } from './hooks/useDarkMode';

function App() {
  const [activeSection, setActiveSection] = useState('about');
  useDarkMode(); // This handles the automatic dark/light mode switching

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'projects', 'feed'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveSection(sectionId);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Navigation activeSection={activeSection} onSectionChange={scrollToSection} />
      
      <main>
        <div id="about">
          <Hero />
        </div>
        
        <div id="projects">
          <Projects />
        </div>
        
        <div id="feed">
          <Feed />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;