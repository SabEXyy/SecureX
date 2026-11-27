import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminPortal from './components/AdminPortal';

function App() {
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    // Check initial hash
    if (window.location.hash === '#admin') {
      setShowAdmin(true);
    }

    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setShowAdmin(true);
      } else if (showAdmin) {
        setShowAdmin(false);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [showAdmin]);

  const handleOpenAdmin = () => {
    window.location.hash = '#admin';
    setShowAdmin(true);
  };

  const handleCloseAdmin = () => {
    window.location.hash = '';
    setShowAdmin(false);
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
          {showAdmin ? (
            <AdminPortal onClose={handleCloseAdmin} />
          ) : (
            <>
              <Navbar onOpenAdmin={handleOpenAdmin} />
              <Hero />
              <About />
              <Services />
              <WhyChooseUs />
              <Gallery />
              <Contact />
              <Footer onOpenAdmin={handleOpenAdmin} />
            </>
          )}
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
