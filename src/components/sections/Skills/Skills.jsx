import { motion } from 'framer-motion';
import SectionHeader from '@ui/SectionHeader';
import SkillCategory from './SkillCategory';
import { staggerContainer, sectionViewport } from '@constants/animations';
import { SKILLS } from '@constants/data';

const Skills = () => (
  <section id="skills" className="py-24 lg:py-32 bg-bg-primary">
    <div className="container-custom">
      <SectionHeader
        number="03"
        title="Skills & Technologies"
        subtitle="Technologies I use to build production-grade applications — no skill bars, just real tools."
      />

      <motion.div
        className="space-y-10"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
      >
        {SKILLS.map((cat) => (
          <SkillCategory key={cat.category} {...cat} />
        ))}
      </motion.div>
    </div>
  </section>
);

export default Skills;
