// src/App.jsx
import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import MatrixRain from './components/MatrixRain';
import LoadingScreen from './components/LoadingScreen';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

function useCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const move = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX - 8}px`;
        cursorRef.current.style.top = `${e.clientY - 8}px`;
      }
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX - 2}px`;
        dotRef.current.style.top = `${e.clientY - 2}px`;
      }
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return { cursorRef, dotRef };
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [activePage, setActivePage] = useState('home');
  const { cursorRef, dotRef } = useCursor();

  const PAGE_TITLES = {
    home: 'HOME',
    dashboard: 'DASHBOARD',
    projects: 'PROJECTS',
    contact: 'CONTACT',
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home': return <Home onNavigate={setActivePage} />;
      case 'dashboard': return <Dashboard />;
      case 'projects': return <Projects />;
      case 'contact': return <Contact />;
      default: return <Home onNavigate={setActivePage} />;
    }
  };

  // ⬇️ HAR DOIM LOADED=TRUE — loading screen muammosini hal qiladi
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div ref={cursorRef} className="custom-cursor hidden md:block" />
      <div ref={dotRef} className="cursor-dot hidden md:block" />

      <MatrixRain opacity={0.06} />
      <div className="fixed inset-0 grid-overlay pointer-events-none z-0" />

      {/* Loading screen — faqat animatsiya uchun, loaded ni bloklamaydi */}
      <LoadingScreen onComplete={() => {}} />

      {loaded && (
        <div className="flex min-h-screen">
          <Sidebar activePage={activePage} onNavigate={setActivePage} />

          <div className="flex-1 md:ml-[220px] flex flex-col min-h-screen">
            <Navbar currentPage={PAGE_TITLES[activePage]} />

            <main className="flex-1 pt-14 relative z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePage}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="min-h-full"
                >
                  {renderPage()}
                </motion.div>
              </AnimatePresence>
            </main>

            <footer className="py-3 px-4 border-t border-cyber-green/10 text-center">
              <span className="text-xs font-mono text-cyber-green/20">
                CYBER_OS v4.2.1 — ALL SYSTEMS NOMINAL — {new Date().getFullYear()}
              </span>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}