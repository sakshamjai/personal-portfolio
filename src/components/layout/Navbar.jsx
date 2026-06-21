import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import useScrollProgress from '@hooks/useScrollProgress';
import useActiveSection from '@hooks/useActiveSection';
import { NAV_LINKS } from '@constants/data';

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) {
    const offset = 72; // navbar height
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
};

// ── Desktop nav link ──────────────────────────────────────────
const NavLink = ({ label, id, active, onClick }) => (
  <button
    onClick={() => onClick(id)}
    className={`relative text-sm font-medium transition-colors duration-200 py-1 ${
      active ? 'text-text-primary' : 'text-text-muted hover:text-text-secondary'
    }`}
    aria-current={active ? 'page' : undefined}
  >
    {label}
    {active && (
      <motion.span
        layoutId="nav-indicator"
        className="absolute -bottom-0.5 left-0 right-0 h-px bg-gradient-accent rounded-full"
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
      />
    )}
  </button>
);

// ── Navbar ────────────────────────────────────────────────────
const Navbar = () => {
  const { isScrolled } = useScrollProgress();
  const activeSection = useActiveSection(SECTION_IDS);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = useCallback((id) => {
    scrollToSection(id);
    setMobileOpen(false);
  }, []);

  return (
    <>
      {/* Main navbar */}
      <motion.nav
        animate={
          isScrolled
            ? {
                backgroundColor: 'rgba(10,10,11,0.85)',
                borderBottomColor: 'rgba(38,38,38,0.8)',
                backdropFilter: 'blur(14px) saturate(180%)',
              }
            : {
                backgroundColor: 'rgba(10,10,11,0)',
                borderBottomColor: 'rgba(38,38,38,0)',
                backdropFilter: 'blur(0px)',
              }
        }
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 right-0 z-50 border-b"
        style={{ WebkitBackdropFilter: isScrolled ? 'blur(14px)' : 'blur(0px)' }}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-[68px]">
            {/* Logo */}
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2 group"
              aria-label="Go to home"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                style={{ background: 'linear-gradient(135deg, #3B82F6, #06B6D4)' }}
              >
                SJ
              </div>
              <span className="text-sm font-semibold text-text-primary hidden sm:block group-hover:opacity-80 transition-opacity">
                Saksham Jain
              </span>
            </button>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.id}
                  {...link}
                  active={activeSection === link.id}
                  onClick={handleNavClick}
                />
              ))}
            </div>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-3">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex btn-primary text-xs px-4 py-2"
                id="navbar-resume-btn"
              >
                Resume ↗
              </a>
              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="md:hidden p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-colors"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed top-[68px] left-0 right-0 z-40 md:hidden"
            style={{
              background: 'rgba(10,10,11,0.96)',
              backdropFilter: 'blur(14px)',
              borderBottom: '1px solid rgba(38,38,38,0.8)',
            }}
          >
            <div className="container-custom py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-150 ${
                    activeSection === link.id
                      ? 'text-text-primary bg-white/[0.04]'
                      : 'text-text-muted hover:text-text-secondary hover:bg-white/[0.02]'
                  }`}
                >
                  <span className="mr-2 text-accent-blue text-xs font-mono opacity-60">
                    {String(NAV_LINKS.indexOf(link) + 1).padStart(2, '0')}.
                  </span>
                  {link.label}
                </button>
              ))}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 btn-primary text-sm text-center"
              >
                View Resume ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
