import { motion } from 'framer-motion';
import {
  SiC, SiCplusplus, SiJavascript,
  SiHtml5, SiCss, SiSass, SiReact, SiRedux, SiTailwindcss,
  SiNodedotjs, SiExpress, SiSocketdotio,
  SiMongodb, SiMysql,
  SiDocker, SiKubernetes, SiGit, SiGithub,
} from 'react-icons/si';
import { Cloud } from 'lucide-react';
import { fadeUp, hoverScale } from '@constants/animations';

// Map icon string names → actual components
const SI_ICONS = {
  SiC, SiCplusplus, SiJavascript,
  SiHtml5, SiCss, SiSass, SiReact, SiRedux, SiTailwindcss,
  SiNodedotjs, SiExpress, SiSocketdotio,
  SiMongodb, SiMysql,
  SiDocker, SiKubernetes, SiGit, SiGithub,
};

const SkillLogo = ({ name, icon, color, text }) => {
  const IconComponent = icon ? (SI_ICONS[icon] ?? null) : null;

  return (
    <motion.div
      variants={fadeUp}
      whileHover={hoverScale}
      className="skill-logo group"
      role="img"
      aria-label={name}
    >
      {/* Tooltip */}
      <span className="skill-tooltip">{name}</span>

      {/* Icon or text fallback */}
      {IconComponent ? (
        <IconComponent
          size={28}
          style={{ color }}
          aria-hidden="true"
        />
      ) : (
        <span
          className="text-[13px] font-bold leading-none px-1"
          style={{ color }}
          aria-hidden="true"
        >
          {text ?? name.slice(0, 3).toUpperCase()}
        </span>
      )}

      {/* Skill name */}
      <span className="text-[11px] text-text-muted font-medium text-center leading-tight">
        {name}
      </span>
    </motion.div>
  );
};

export default SkillLogo;
