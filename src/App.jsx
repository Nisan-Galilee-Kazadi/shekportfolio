import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Sidebar from './components/Sidebar';
import About from './components/About';
import Resume from './components/Resume';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import MobileNavigation from './components/MobileNavigation';
import Header from './components/Header';
import { scroller } from 'react-scroll';

function App() {
  const [activeSpecialty, setActiveSpecialty] = useState(null); // 'photography' | 'design' | null
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    const body = window.document.body;
    if (isDarkMode) {
      root.classList.add('dark');
      body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const handleExplore = (specialty) => {
    setActiveSpecialty(specialty);
    scroller.scrollTo('about', {
      duration: 800,
      delay: 0,
      smooth: 'easeInOutQuart',
    });
  };

  return (
    <div className={`${isDarkMode ? 'dark' : ''} bg-white dark:bg-[#121212] min-h-screen text-dark dark:text-light font-sans selection:bg-primary selection:text-white transition-colors duration-300 w-full overflow-hidden`}>
      <Header
        toggleTheme={toggleDarkMode}
        isDarkMode={isDarkMode}
        activeSpecialty={activeSpecialty}
        onExplore={handleExplore}
      />
      <Sidebar
        toggleTheme={toggleDarkMode}
        isDarkMode={isDarkMode}
        activeSpecialty={activeSpecialty}
        onExplore={handleExplore}
      />s
      <MobileNavigation
        activeSpecialty={activeSpecialty}
      />

      <main className="w-full md:pr-28 pt-20 pb-20 md:pt-20 md:pb-0">
        <Hero onExplore={handleExplore} artistName="Shek Mpoyi" />
        <About activeTab={activeSpecialty} artistName="Shek Mpoyi" />
        <Resume />
        <Portfolio activeTab={activeSpecialty} />
        <Contact />
      </main>

      <footer className="bg-gray-100 text-[12px] dark:bg-[#111] text-gray-500 py-12 pb-32 md:pb-12 text-center md:pr-28 text-sm transition-colors duration-300">
        <p className="font-[100] tracking-widest">
          &copy; {new Date().getFullYear()} SHEK MPOYI Portfolio <br /> by{' '}
          <a
            href="https://galileokzadidev.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors duration-300"
          >
            Nisan Galilee Kazadi
          </a>
          . tout droit reservé.
        </p>
      </footer>
    </div>
  );
}

export default App;
