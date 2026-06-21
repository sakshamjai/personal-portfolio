import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, FileText, Mail, ExternalLink } from 'lucide-react';
import { SiLeetcode } from 'react-icons/si';
import HeroBackground from './HeroBackground';
import TypingAnimation from './TypingAnimation';
import Badge from '@ui/Badge';
import { SOCIAL, HERO_TAGLINE } from '@constants/data';
import { staggerContainer, fadeUp, slideInRight, sectionViewport, hoverScale } from '@constants/animations';

// Profile image path — place your photo at src/assets/images/profile.jpg
const PROFILE_IMG_SRC = '/src/assets/images/profile.jpg';


// ── Social icon button ────────────────────────────────────────
const SocialBtn = ({ href, icon: Icon, label }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    whileHover={hoverScale}
    whileTap={{ scale: 0.94 }}
    className="w-10 h-10 rounded-xl flex items-center justify-center
               text-text-muted hover:text-text-primary
               border border-border-dark hover:border-accent-blue/40
               bg-bg-card hover:bg-accent-blue/5
               transition-colors duration-200"
  >
    <Icon size={18} aria-hidden="true" />
  </motion.a>
);

// ── Profile photo ─────────────────────────────────────────────
const ProfilePhoto = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      variants={slideInRight}
      className="flex-shrink-0 flex items-center justify-center"
    >
      <div className="relative">
        {/* Outer glow */}
        <div
          className="absolute -inset-4 rounded-full opacity-30 blur-2xl"
          style={{ background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        {/* Ring */}
        <div className="profile-ring w-[260px] h-[260px] lg:w-[300px] lg:h-[300px]">
          {!imgError ? (
            <img
              src={PROFILE_IMG_SRC}
              alt="Saksham Jain — Full Stack & Backend Engineer"
              className="w-full h-full object-cover rounded-full"
              loading="eager"
              width="300"
              height="300"
              onError={() => setImgError(true)}
            />
          ) : (
            /* Fallback: Initials avatar */
            <div className="w-full h-full rounded-full bg-bg-card flex items-center justify-center">
              <span className="text-6xl font-bold accent-gradient-text select-none" aria-label="SJ initials">SJ</span>
            </div>
          )}
        </div>
        {/* Floating available badge */}
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.4 }}
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap"
        >
          <Badge variant="success" className="shadow-lg text-[11px]">
            Available for hire
          </Badge>
        </motion.div>
      </div>
    </motion.div>
  );
};

// ── Hero ──────────────────────────────────────────────────────
const Hero = () => (
  <section
    id="home"
    className="relative min-h-screen flex items-center"
    aria-label="Hero section"
  >
    <HeroBackground />

    <div className="container-custom relative z-10 pt-24 pb-16 lg:pt-32 lg:pb-24 w-full">
      <motion.div
        className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        viewport={sectionViewport}
      >
        {/* ── Left: Content ──────────────────────────────── */}
        <div className="flex-1 text-center lg:text-left">
          {/* Availability badge */}
          <motion.div variants={fadeUp} className="flex justify-center lg:justify-start mb-6">
            <Badge variant="default" dotColor="#22C55E">
              Open to Full Stack &amp; Backend Opportunities
            </Badge>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={fadeUp}
            className="text-display font-bold mb-4 tracking-tight"
          >
            <span className="text-text-primary">Saksham </span>
            <span className="accent-gradient-text">Jain</span>
          </motion.h1>

          {/* Typing role */}
          <motion.div
            variants={fadeUp}
            className="text-xl lg:text-2xl text-text-secondary font-medium mb-6 min-h-[2rem]"
          >
            I build as a&nbsp;
            <TypingAnimation />
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={fadeUp}
            className="text-text-muted text-base lg:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8"
          >
            {HERO_TAGLINE}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
          >
            <motion.a
              href={SOCIAL.resume}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary"
              id="hero-resume-btn"
            >
              <FileText size={15} aria-hidden="true" />
              Resume
              <ExternalLink size={13} aria-hidden="true" />
            </motion.a>
            <motion.a
              href={SOCIAL.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-outline"
              id="hero-github-btn"
            >
              <Github size={15} aria-hidden="true" />
              GitHub
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/saksham-jain-532587272"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-outline"
              id="hero-linkedin-btn"
            >
              <Linkedin size={15} aria-hidden="true" />
              LinkedIn
            </motion.a>
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-ghost"
              id="hero-contact-btn"
            >
              <Mail size={15} aria-hidden="true" />
              Contact Me
            </motion.a>
          </motion.div>

          {/* Social links */}
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-3 justify-center lg:justify-start"
          >
            <SocialBtn href={SOCIAL.github} icon={Github} label="GitHub profile" />
            <SocialBtn href="https://www.linkedin.com/in/saksham-jain-532587272" icon={Linkedin} label="LinkedIn profile" />
            <SocialBtn href={SOCIAL.leetcode} icon={SiLeetcode} label="LeetCode profile" />
            <SocialBtn href={`mailto:${SOCIAL.email}`} icon={Mail} label="Send email" />
          </motion.div>
        </div>

        {/* ── Right: Profile Photo ────────────────────────── */}
        <ProfilePhoto />
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-text-muted text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-accent-blue to-transparent"
        />
      </motion.div>
    </div>
  </section>
);

export default Hero;
