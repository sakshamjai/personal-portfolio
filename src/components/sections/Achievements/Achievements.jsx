import { motion } from 'framer-motion';
import { Users, Trophy, Award, Code, ExternalLink } from 'lucide-react';
import SectionHeader from '@ui/SectionHeader';
import { fadeUp, staggerContainer, sectionViewport, cardViewport } from '@constants/animations';
import { ACHIEVEMENTS, CERTIFICATIONS } from '@constants/data';

const ICONS = { Users, Trophy, Award, Code };

// ── Leadership card ───────────────────────────────────────────
const LeadershipCard = ({ title, description, icon }) => {
  const Icon = ICONS[icon] ?? Users;
  return (
    <motion.div
      variants={fadeUp}
      viewport={cardViewport}
      className="relative card-base card-hover overflow-hidden"
    >
      <div className="achievement-card-accent" aria-hidden="true" />
      <div className="flex items-start gap-4 pt-2">
        <div className="w-10 h-10 rounded-lg bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center flex-shrink-0">
          <Icon size={18} className="text-accent-blue" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-text-primary font-semibold text-sm mb-1">{title}</h3>
          <p className="text-text-muted text-sm leading-relaxed">{description}</p>
        </div>
      </div>
    </motion.div>
  );
};

// ── LeetCode stats ────────────────────────────────────────────
const LeetCodeStats = () => {
  const { total, medium, hard, profile } = ACHIEVEMENTS.leetcode;
  const stats = [
    { label: 'Problems Solved', value: total, color: '#22C55E' },
    { label: 'Medium', value: medium, color: '#F59E0B' },
    { label: 'Hard', value: hard, color: '#EF4444' },
  ];

  return (
    <motion.div
      variants={fadeUp}
      className="relative card-base card-hover overflow-hidden"
    >
      <div className="achievement-card-accent" aria-hidden="true" />
      <div className="flex items-start justify-between gap-4 mb-4 pt-2">
        <div>
          <h3 className="text-text-primary font-semibold text-sm">LeetCode</h3>
          <p className="text-text-muted text-xs mt-0.5">Problem Solving Stats</p>
        </div>
        <a
          href={profile}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View LeetCode profile"
          className="text-text-muted hover:text-accent-blue transition-colors"
        >
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {stats.map(({ label, value, color }) => (
          <div key={label} className="text-center p-3 rounded-lg bg-white/[0.02] border border-border-dark">
            <p className="stat-number text-xl font-bold mb-0.5" style={{ color }}>
              {value}
            </p>
            <p className="text-text-muted text-[11px] leading-tight">{label}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

// ── Hackathon card ────────────────────────────────────────────
const HackathonCard = () => {
  const { name, duration, project, result } = ACHIEVEMENTS.hackathon;
  return (
    <motion.div
      variants={fadeUp}
      className="relative card-base card-hover overflow-hidden md:col-span-2"
    >
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: 'linear-gradient(90deg, #8B5CF6, #06B6D4)' }}
        aria-hidden="true"
      />
      <div className="flex flex-col sm:flex-row items-start gap-4 pt-2">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.25)' }}
        >
          <Trophy size={22} style={{ color: '#8B5CF6' }} aria-hidden="true" />
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="text-text-primary font-semibold text-sm">{name}</h3>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20">
              {duration}
            </span>
          </div>
          <p className="text-accent-blue text-xs font-medium mb-1">Built: {project}</p>
          <p className="text-text-muted text-sm leading-relaxed">{result}</p>
        </div>
      </div>
    </motion.div>
  );
};

// ── Certification card ────────────────────────────────────────
const CertificationCard = ({ issuer, title, type, topics, color }) => (
  <motion.div
    variants={fadeUp}
    viewport={cardViewport}
    className="card-base card-hover"
  >
    <div
      className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full mb-3"
      style={{ background: `${color}12`, color, border: `1px solid ${color}25` }}
    >
      {issuer}
    </div>
    <h3 className="text-text-primary font-semibold text-sm mb-0.5">{title}</h3>
    <p className="text-text-muted text-xs mb-3">{type}</p>
    <div className="flex flex-wrap gap-1.5">
      {topics.map((t) => (
        <span key={t} className="tech-badge text-[11px]">
          {t}
        </span>
      ))}
    </div>
  </motion.div>
);

// ── Achievements ──────────────────────────────────────────────
const Achievements = () => (
  <section id="achievements" className="py-24 lg:py-32 bg-bg-primary">
    <div className="container-custom">
      <SectionHeader
        number="05"
        title="Achievements & Leadership"
        subtitle="Milestones, leadership roles, and credentials from the journey so far."
      />

      {/* Leadership + LeetCode */}
      <motion.div
        className="grid md:grid-cols-2 gap-5 mb-8"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
      >
        {ACHIEVEMENTS.leadership.map((item) => (
          <LeadershipCard key={item.title} {...item} />
        ))}
        <LeetCodeStats />
        <HackathonCard />
      </motion.div>

      {/* Certifications */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
        className="mb-4"
      >
        <h3 className="text-xs font-semibold text-text-muted uppercase tracking-widest mb-5">
          Certifications
        </h3>
      </motion.div>
      <motion.div
        className="grid sm:grid-cols-2 gap-5"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
      >
        {CERTIFICATIONS.map((cert) => (
          <CertificationCard key={cert.id} {...cert} />
        ))}
      </motion.div>
    </div>
  </section>
);

export default Achievements;
