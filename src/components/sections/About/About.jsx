import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Briefcase, Star } from 'lucide-react';
import SectionHeader from '@ui/SectionHeader';
import AnimatedSection from '@ui/AnimatedSection';
import { fadeUp, staggerContainer, sectionViewport } from '@constants/animations';
import { ABOUT } from '@constants/data';

// ── Info Card ─────────────────────────────────────────────────
const InfoCard = ({ icon: Icon, label, children, color = '#3B82F6' }) => (
  <motion.div
    variants={fadeUp}
    className="card-base flex items-start gap-4 card-hover"
  >
    <div
      className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
      style={{ background: `${color}18` }}
    >
      <Icon size={18} style={{ color }} aria-hidden="true" />
    </div>
    <div>
      <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">
        {label}
      </p>
      {children}
    </div>
  </motion.div>
);

// ── About ─────────────────────────────────────────────────────
const About = () => (
  <section id="about" className="py-24 lg:py-32 bg-bg-secondary">
    <div className="container-custom">
      <SectionHeader
        number="01"
        title="About Me"
        subtitle="A little about who I am, where I'm from, and what drives me."
      />

      <div className="grid lg:grid-cols-[1fr_380px] gap-12 items-start">
        {/* Bio */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
          className="space-y-5"
        >
          {ABOUT.bio.split('\n\n').map((para, i) => (
            <motion.p
              key={i}
              variants={fadeUp}
              className="text-text-secondary leading-relaxed text-base lg:text-[17px]"
            >
              {para}
            </motion.p>
          ))}

          {/* Quick highlights */}
          <motion.div
            variants={fadeUp}
            className="pt-4 flex flex-wrap gap-3"
          >
            {[
              '2+ Years Experience',
              'Full Stack & Backend',
              'AI / LLM Workflows',
              'Open to Opportunities',
            ].map((tag) => (
              <span
                key={tag}
                className="tech-badge text-xs"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Info cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
          className="space-y-4"
        >
          <InfoCard icon={GraduationCap} label="Education" color="#3B82F6">
            <p className="text-text-primary font-semibold text-sm">
              {ABOUT.education.degree}
            </p>
            <p className="text-text-secondary text-sm">{ABOUT.education.university}</p>
            <div className="flex items-center gap-3 mt-1.5">
              <span className="flex items-center gap-1 text-xs text-text-muted">
                <Star size={11} className="text-yellow-500" aria-hidden="true" />
                CGPA {ABOUT.education.cgpa}
              </span>
              <span className="text-xs text-text-muted">
                Graduating {ABOUT.education.graduating}
              </span>
            </div>
          </InfoCard>

          <InfoCard icon={MapPin} label="Location" color="#06B6D4">
            <p className="text-text-primary text-sm font-medium">{ABOUT.location}</p>
            <p className="text-text-muted text-xs mt-0.5">Open to remote &amp; relocation</p>
          </InfoCard>

          <InfoCard icon={Briefcase} label="Status" color="#22C55E">
            <p className="text-text-primary text-sm font-medium">{ABOUT.status}</p>
            <p className="text-text-muted text-xs mt-0.5">Full-time / Contract roles</p>
          </InfoCard>
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;
