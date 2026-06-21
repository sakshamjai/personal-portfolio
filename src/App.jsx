import { useState, useEffect } from 'react';

// Layout
import Navbar from '@layout/Navbar';
import Footer from '@layout/Footer';
import ScrollProgress from '@layout/ScrollProgress';

// UI
import BackToTop from '@ui/BackToTop';

// Sections
import Hero from '@sections/Hero/Hero';
import About from '@sections/About/About';
import WhatIBuild from '@sections/WhatIBuild/WhatIBuild';
import Skills from '@sections/Skills/Skills';
import Projects from '@sections/Projects/Projects';
import Achievements from '@sections/Achievements/Achievements';
import CurrentFocus from '@sections/CurrentFocus/CurrentFocus';
import Contact from '@sections/Contact/Contact';

// Styles
import './styles/index.css';

// ── Cursor spotlight ──────────────────────────────────────────
const CursorSpotlight = () => {
  const [pos, setPos] = useState({ x: -999, y: -999 });

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <div
      className="cursor-spotlight"
      aria-hidden="true"
      style={{
        background: `radial-gradient(700px circle at ${pos.x}px ${pos.y}px, rgba(59,130,246,0.04), transparent 70%)`,
      }}
    />
  );
};

// ── Section divider ───────────────────────────────────────────
const Divider = () => (
  <div className="section-divider" role="separator" aria-hidden="true" />
);

// ── App ───────────────────────────────────────────────────────
function App() {
  return (
    <>
      {/* Scroll progress bar */}
      <ScrollProgress />

      {/* Cursor spotlight */}
      <CursorSpotlight />

      {/* Sticky navbar */}
      <Navbar />

      {/* Back to top FAB */}
      <BackToTop />

      {/* Main content */}
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Divider />
        <About />
        <Divider />
        <WhatIBuild />
        <Divider />
        <Skills />
        <Divider />
        <Projects />
        <Divider />
        <Achievements />
        <Divider />
        <CurrentFocus />
        <Divider />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
