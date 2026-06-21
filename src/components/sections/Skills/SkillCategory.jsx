import { motion } from 'framer-motion';
import SkillLogo from './SkillLogo';
import { staggerFast, fadeUp, sectionViewport } from '@constants/animations';

const SkillCategory = ({ category, items }) => (
  <div>
    <motion.h3
      variants={fadeUp}
      className="text-xs font-semibold text-text-muted uppercase tracking-widest mb-4"
    >
      {category}
    </motion.h3>
    <motion.div
      className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3"
      variants={staggerFast}
    >
      {items.map((skill) => (
        <SkillLogo key={skill.name} {...skill} />
      ))}
    </motion.div>
  </div>
);

export default SkillCategory;
