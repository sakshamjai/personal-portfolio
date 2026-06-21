import { motion } from 'framer-motion';
import { Server, Brain, Network, Cloud, Layers } from 'lucide-react';
import SectionHeader from '@ui/SectionHeader';
import { fadeUp, staggerContainer, sectionViewport } from '@constants/animations';
import { CURRENT_FOCUS } from '@constants/data';

const ICONS = { Server, Brain, Network, Cloud, Layers };

const CurrentFocus = () => (
  <section id="current-focus" className="py-24 lg:py-32 bg-bg-secondary">
    <div className="container-custom">
      <div className="max-w-3xl mx-auto text-center">
        <SectionHeader
          number="06"
          title={CURRENT_FOCUS.headline}
          subtitle={CURRENT_FOCUS.description}
          align="center"
        />

        <motion.div
          className="flex flex-wrap justify-center gap-3 mt-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
        >
          {CURRENT_FOCUS.areas.map(({ label, icon }) => {
            const Icon = ICONS[icon] ?? Server;
            return (
              <motion.div
                key={label}
                variants={fadeUp}
                whileHover={{ y: -3, scale: 1.02 }}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl
                           border border-border-dark bg-bg-card
                           text-text-secondary text-sm font-medium
                           hover:border-accent-blue/30 hover:text-text-primary
                           hover:bg-accent-blue/5
                           transition-all duration-200 cursor-default"
              >
                <Icon
                  size={15}
                  className="text-accent-blue"
                  aria-hidden="true"
                />
                {label}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Decorative glow */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
          className="mt-12 pt-12 border-t border-border-dark"
        >
          <p className="text-text-muted text-sm">
            Always learning · Always building · Always improving
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

export default CurrentFocus;
