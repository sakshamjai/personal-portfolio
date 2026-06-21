import { motion } from 'framer-motion';
import { Github, ExternalLink, Zap } from 'lucide-react';
import TechTag from '@ui/TechTag';
import Badge from '@ui/Badge';
import { fadeUp, hoverLift, cardViewport } from '@constants/animations';

const ProjectCard = ({
  title,
  subtitle,
  description,
  github,
  live,
  impact,
  tech,
  features,
  challenge,
  color,
  featured,
}) => (
  <motion.article
    variants={fadeUp}
    whileHover={hoverLift}
    viewport={cardViewport}
    className="relative group rounded-2xl border border-border-dark bg-bg-card overflow-hidden
               transition-all duration-300 hover:border-accent-blue/30 hover:shadow-card-hover"
    aria-label={`${title} project`}
  >
    {/* Top accent line */}
    <div
      className="h-[2px] w-full"
      style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      aria-hidden="true"
    />

    <div className="p-6 lg:p-8">
      {/* Header row */}
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            {featured && (
              <Badge variant="featured" className="text-[10px] px-2 py-0.5">
                Featured
              </Badge>
            )}
            {impact && (
              <span
                className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full"
                style={{
                  background: `${color}15`,
                  color,
                  border: `1px solid ${color}25`,
                }}
              >
                <Zap size={10} aria-hidden="true" />
                {impact}
              </span>
            )}
          </div>
          <h3 className="text-lg lg:text-xl font-bold text-text-primary leading-tight">
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm text-text-muted mt-0.5">{subtitle}</p>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {github && (
            <motion.a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} GitHub repository`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.93 }}
              className="w-9 h-9 rounded-lg flex items-center justify-center
                         text-text-muted hover:text-text-primary
                         border border-border-dark hover:border-border-hover
                         bg-bg-secondary hover:bg-white/[0.04] transition-all duration-200"
            >
              <Github size={16} aria-hidden="true" />
            </motion.a>
          )}
          {live && (
            <motion.a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} live demo`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.93 }}
              className="w-9 h-9 rounded-lg flex items-center justify-center
                         text-text-muted hover:text-accent-blue
                         border border-border-dark hover:border-accent-blue/40
                         bg-bg-secondary hover:bg-accent-blue/5 transition-all duration-200"
            >
              <ExternalLink size={16} aria-hidden="true" />
            </motion.a>
          )}
        </div>
      </div>

      {/* Divider */}
      <div className="section-divider mb-5" aria-hidden="true" />

      {/* Description */}
      <p className="text-text-secondary text-sm leading-relaxed mb-5">
        {description}
      </p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {tech.map((t) => (
          <TechTag key={t}>{t}</TechTag>
        ))}
      </div>

      {/* Key features */}
      <div className="mb-5">
        <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
          Key Features
        </p>
        <ul className="space-y-1.5">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-text-secondary">
              <span
                className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full"
                style={{ background: color }}
                aria-hidden="true"
              />
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* Technical challenge callout */}
      <div
        className="rounded-xl p-4 border"
        style={{
          background: `${color}08`,
          borderColor: `${color}20`,
        }}
      >
        <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color }}>
          ⚡ Technical Challenge
        </p>
        <p className="text-text-muted text-sm leading-relaxed">{challenge}</p>
      </div>
    </div>
  </motion.article>
);

export default ProjectCard;
