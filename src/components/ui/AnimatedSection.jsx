import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, sectionViewport } from '@constants/animations';

/**
 * Scroll-triggered animation wrapper for any section or group of elements.
 * Children must be motion-aware or wrapped individually.
 *
 * @param {boolean} stagger - Whether to stagger children's animations
 * @param {object} variants - Custom variants (defaults to staggerContainer + fadeUp)
 * @param {string} className - Additional class names
 * @param {object} viewport - Custom viewport config
 */
const AnimatedSection = ({
  children,
  stagger = true,
  className = '',
  variants,
  viewport,
  delay = 0,
  as: Tag = 'div',
}) => {
  const MotionTag = motion[Tag] ?? motion.div;

  return (
    <MotionTag
      variants={variants ?? (stagger ? staggerContainer : fadeUp)}
      initial="hidden"
      whileInView="visible"
      viewport={viewport ?? sectionViewport}
      className={className}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </MotionTag>
  );
};

export default AnimatedSection;
