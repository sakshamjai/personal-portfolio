import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';
import { SiLeetcode } from 'react-icons/si';
import SectionHeader from '@ui/SectionHeader';
import ContactForm from './ContactForm';
import { fadeUp, staggerContainer, sectionViewport } from '@constants/animations';
import { SOCIAL } from '@constants/data';

// ── Contact info item ─────────────────────────────────────────
const InfoItem = ({ icon: Icon, label, value, href, color = '#3B82F6' }) => (
  <motion.div variants={fadeUp} className="flex items-center gap-3">
    <div
      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
      style={{ background: `${color}12`, border: `1px solid ${color}20` }}
    >
      <Icon size={16} style={{ color }} aria-hidden="true" />
    </div>
    <div className="min-w-0">
      <p className="text-xs text-text-muted">{label}</p>
      {href ? (
        <a
          href={href}
          target={href.startsWith('mailto') || href.startsWith('tel') ? undefined : '_blank'}
          rel="noopener noreferrer"
          className="text-sm text-text-secondary hover:text-accent-blue transition-colors font-medium truncate block"
        >
          {value}
        </a>
      ) : (
        <p className="text-sm text-text-secondary font-medium">{value}</p>
      )}
    </div>
  </motion.div>
);

// ── Social link ───────────────────────────────────────────────
const SocialLink = ({ href, icon: Icon, label }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    whileHover={{ y: -3, scale: 1.08 }}
    whileTap={{ scale: 0.93 }}
    className="w-10 h-10 rounded-xl flex items-center justify-center
               text-text-muted hover:text-text-primary
               border border-border-dark hover:border-accent-blue/40
               bg-bg-card hover:bg-accent-blue/5
               transition-colors duration-200"
  >
    <Icon size={17} aria-hidden="true" />
  </motion.a>
);

// ── Contact ───────────────────────────────────────────────────
const Contact = () => (
  <section id="contact" className="py-24 lg:py-32 bg-bg-primary">
    <div className="container-custom">
      <SectionHeader
        number="07"
        title="Get In Touch"
        subtitle="Have a role, project, or collaboration in mind? I'd love to hear from you."
      />

      <div className="grid lg:grid-cols-[380px_1fr] gap-10 lg:gap-14 items-start">
        {/* ── Left: Contact info ──────────────────────────── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
          className="space-y-6"
        >
          <motion.div variants={fadeUp}>
            <h3 className="text-text-primary font-semibold text-base mb-4">
              Contact Information
            </h3>
            <div className="space-y-4">
              <InfoItem
                icon={Mail}
                label="Email"
                value={SOCIAL.email}
                href={`mailto:${SOCIAL.email}`}
                color="#3B82F6"
              />
              <InfoItem
                icon={Phone}
                label="Phone"
                value={SOCIAL.phone}
                href={`tel:${SOCIAL.phone}`}
                color="#06B6D4"
              />
              <InfoItem
                icon={MapPin}
                label="Location"
                value={SOCIAL.location}
                color="#10B981"
              />
            </div>
          </motion.div>

          {/* Divider */}
          <motion.div variants={fadeUp} className="section-divider" aria-hidden="true" />

          {/* Social profiles */}
          <motion.div variants={fadeUp}>
            <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-4">
              Find me online
            </p>
            <div className="flex items-center gap-3">
              <SocialLink href={SOCIAL.github} icon={Github} label="GitHub" />
              <SocialLink href="https://www.linkedin.com/in/saksham-jain-532587272" icon={Linkedin} label="LinkedIn" />
              <SocialLink href={SOCIAL.leetcode} icon={SiLeetcode} label="LeetCode" />
            </div>
          </motion.div>

          {/* Availability note */}
          <motion.div
            variants={fadeUp}
            className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5"
          >
            <div className="flex items-start gap-2.5">
              <span className="relative flex h-2 w-2 mt-1 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <div>
                <p className="text-emerald-400 text-sm font-medium">Currently available</p>
                <p className="text-text-muted text-xs mt-0.5">
                  Open to full-time roles, contracts &amp; freelance projects.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Right: Form ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          viewport={sectionViewport}
          className="rounded-2xl border border-border-dark bg-bg-card p-6 lg:p-8"
        >
          <h3 className="text-text-primary font-semibold text-base mb-6">Send a message</h3>
          <ContactForm />
        </motion.div>
      </div>
    </div>
  </section>
);

export default Contact;
