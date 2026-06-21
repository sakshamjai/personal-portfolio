/**
 * Small pill tag for displaying technology names in project/skill cards.
 */
const TechTag = ({ children, className = '' }) => (
  <span className={`tech-badge ${className}`}>{children}</span>
);

export default TechTag;
