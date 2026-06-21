/**
 * Availability / Status badge pill.
 * Shows a pulsing green dot + label.
 */
const Badge = ({ children, className = '', dotColor = '#22C55E', variant = 'default' }) => {
  const base =
    'inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full border';

  const variants = {
    default: 'bg-white/[0.04] border-white/[0.08] text-text-secondary',
    success: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    info: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    featured: 'bg-gradient-accent text-white border-transparent',
  };

  return (
    <span className={`${base} ${variants[variant]} ${className}`}>
      {variant !== 'featured' && (
        <span
          className="relative flex h-1.5 w-1.5"
          aria-hidden="true"
        >
          <span
            className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
            style={{ backgroundColor: dotColor }}
          />
          <span
            className="relative inline-flex h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: dotColor }}
          />
        </span>
      )}
      {children}
    </span>
  );
};

export default Badge;
