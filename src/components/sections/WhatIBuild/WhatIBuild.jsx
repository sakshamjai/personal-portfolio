import { motion } from 'framer-motion';
import SectionHeader from '@ui/SectionHeader';
import BuildCard from './BuildCard';
import { staggerContainer, sectionViewport } from '@constants/animations';
import { WHAT_I_BUILD } from '@constants/data';

const WhatIBuild = () => (
  <section id="what-i-build" className="py-24 lg:py-32 bg-bg-primary">
    <div className="container-custom">
      <SectionHeader
        number="02"
        title="What I Build"
        subtitle="Areas where I design, architect, and ship production-grade software."
      />

      <motion.div
        className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
      >
        {WHAT_I_BUILD.map((item) => (
          <BuildCard key={item.id} {...item} />
        ))}
      </motion.div>
    </div>
  </section>
);

export default WhatIBuild;
