import { motion } from 'framer-motion';
import { Server, Zap, Brain, Layers } from 'lucide-react';
import { fadeUp, hoverLift, cardViewport } from '@constants/animations';

const ICONS = { Server, Zap, Brain, Layers };

const BuildCard = ({ icon, title, description, tech, gradient, iconColor }) => {
  const Icon = ICONS[icon] ?? Server;

  return (
    <motion.div
      variants={fadeUp}
      whileHover={hoverLift}
      viewport={cardViewport}
      className="relative group rounded-xl border border-border-dark bg-bg-card p-6
                 overflow-hidden transition-all duration-300
                 hover:border-accent-blue/30 hover:shadow-card-hover"
    >
      {/* Background gradient on hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        aria-hidden="true"
      />

      {/* Gradient border top line */}
      <div
        className="absolute top-0 left-0 right-0 h-[1.5px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, ${iconColor}, transparent)` }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Icon */}
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
          style={{ background: `${iconColor}18`, border: `1px solid ${iconColor}25` }}
        >
          <Icon size={20} style={{ color: iconColor }} aria-hidden="true" />
        </div>

        {/* Title */}
        <h3 className="text-text-primary font-semibold text-base mb-2">{title}</h3>

        {/* Description */}
        <p className="text-text-muted text-sm leading-relaxed mb-4">{description}</p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {tech.map((t) => (
            <span
              key={t}
              className="text-[11px] font-medium px-2 py-0.5 rounded-md"
              style={{
                background: `${iconColor}10`,
                color: iconColor,
                border: `1px solid ${iconColor}20`,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default BuildCard;
