/**
 * Shared Framer Motion animation variants
 * Used consistently across all components for a unified motion language.
 */

// ── Easing curves ─────────────────────────────────────────────
export const ease = {
  smooth: [0.16, 1, 0.3, 1],      // expo out — snappy entries
  gentle: [0.25, 0.46, 0.45, 0.94], // cubic out — gentle entries
  spring: { type: 'spring', stiffness: 300, damping: 28 },
};

// ── Fade Up — Primary entrance animation ──────────────────────
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: ease.smooth },
  },
};

// ── Fade In — Opacity only ────────────────────────────────────
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

// ── Scale In — Cards, badges ──────────────────────────────────
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: ease.smooth },
  },
};

// ── Slide in from left ────────────────────────────────────────
export const slideInLeft = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: ease.smooth },
  },
};

// ── Slide in from right ───────────────────────────────────────
export const slideInRight = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: ease.smooth },
  },
};

// ── Stagger container — wraps staggered children ──────────────
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

// ── Stagger container (fast) ──────────────────────────────────
export const staggerFast = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
};

// ── Stagger container (slow) ──────────────────────────────────
export const staggerSlow = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

// ── Hero name letter animation ────────────────────────────────
export const letterContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.035,
      delayChildren: 0.3,
    },
  },
};

export const letterChild = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: ease.smooth },
  },
};

// ── Hover lift — used with whileHover ─────────────────────────
export const hoverLift = {
  y: -4,
  transition: { duration: 0.2, ease: 'easeOut' },
};

// ── Hover scale — subtle scale for icons ─────────────────────
export const hoverScale = {
  scale: 1.12,
  transition: { duration: 0.2, ease: 'easeOut' },
};

// ── Tap scale — subtle press feedback ────────────────────────
export const tapScale = { scale: 0.97 };

// ── Section viewport config ───────────────────────────────────
// Use this as the 'viewport' prop on motion.div
export const sectionViewport = { once: true, amount: 0.15 };
export const cardViewport = { once: true, amount: 0.1 };

// ── Navbar bg transition ──────────────────────────────────────
export const navbarBg = {
  transparent: {
    backgroundColor: 'rgba(10,10,11,0)',
    borderBottomColor: 'rgba(38,38,38,0)',
    backdropFilter: 'blur(0px)',
  },
  frosted: {
    backgroundColor: 'rgba(10,10,11,0.85)',
    borderBottomColor: 'rgba(38,38,38,0.8)',
    backdropFilter: 'blur(14px)',
  },
};
