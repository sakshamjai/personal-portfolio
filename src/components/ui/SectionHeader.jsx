import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, sectionViewport } from '@constants/animations';

/**
 * Reusable section header with:
 * - Section number label (e.g. "01")
 * - Title (gradient text)
 * - Optional subtitle/description
 */
const SectionHeader = ({ number, title, subtitle, align = 'left', className = '' }) => {
  const alignClass = {
    left: 'text-left',
    center: 'text-center items-center',
    right: 'text-right items-end',
  }[align];

  return (
    <motion.div
      className={`flex flex-col gap-3 mb-14 ${alignClass} ${className}`}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
    >
      {number && (
        <motion.span variants={fadeUp} className="section-number">
          {number}
        </motion.span>
      )}
      <motion.h2
        variants={fadeUp}
        className="text-section-title font-bold gradient-text"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          className="text-text-secondary text-base lg:text-lg max-w-2xl leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
      {/* Decorative underline */}
      <motion.div
        variants={fadeUp}
        className={`h-px w-16 mt-1 ${align === 'center' ? 'mx-auto' : ''}`}
        style={{ background: 'linear-gradient(90deg, #3B82F6, #06B6D4)' }}
      />
    </motion.div>
  );
};

export default SectionHeader;
