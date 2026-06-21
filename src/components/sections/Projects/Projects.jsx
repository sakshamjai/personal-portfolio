import { motion } from 'framer-motion';
import SectionHeader from '@ui/SectionHeader';
import ProjectCard from './ProjectCard';
import { staggerContainer, sectionViewport } from '@constants/animations';
import { PROJECTS } from '@constants/data';

const Projects = () => (
  <section id="projects" className="py-24 lg:py-32 bg-bg-secondary">
    <div className="container-custom">
      <SectionHeader
        number="04"
        title="Featured Projects"
        subtitle="Production-grade applications built with real engineering challenges and shipped solutions."
      />

      <motion.div
        className="grid md:grid-cols-2 gap-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
      >
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </motion.div>
    </div>
  </section>
);

export default Projects;
