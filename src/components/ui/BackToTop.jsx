import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import useScrollToTop from '@hooks/useScrollToTop';

const BackToTop = () => {
  const { isVisible, scrollToTop } = useScrollToTop(500);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          key="back-to-top"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          whileHover={{ y: -3, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Back to top"
          id="back-to-top-btn"
          className="fixed bottom-8 right-6 z-50 w-10 h-10 rounded-full
                     flex items-center justify-center
                     border border-border-dark bg-bg-card
                     text-text-secondary hover:text-text-primary
                     hover:border-accent-blue/50 hover:shadow-glow-blue
                     transition-colors duration-200"
        >
          <ArrowUp size={16} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
