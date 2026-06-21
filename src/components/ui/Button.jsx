import { motion } from 'framer-motion';
import { hoverLift, tapScale } from '@constants/animations';

/**
 * Button variants:
 *  - 'primary'  → blue→cyan gradient fill
 *  - 'outline'  → bordered, transparent bg
 *  - 'ghost'    → no border, subtle hover
 */
const Button = ({
  children,
  href,
  onClick,
  variant = 'outline',
  className = '',
  external = false,
  icon: Icon,
  iconRight,
  disabled = false,
  id,
  ...props
}) => {
  const variantClass = {
    primary: 'btn-primary',
    outline: 'btn-outline',
    ghost: 'btn-ghost',
  }[variant] ?? 'btn-outline';

  const content = (
    <>
      {Icon && !iconRight && <Icon size={16} aria-hidden="true" />}
      {children}
      {Icon && iconRight && <Icon size={16} aria-hidden="true" />}
    </>
  );

  const motionProps = {
    whileHover: disabled ? {} : hoverLift,
    whileTap: disabled ? {} : tapScale,
    className: `${variantClass} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`,
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        id={id}
        aria-label={typeof children === 'string' ? children : undefined}
        {...motionProps}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      id={id}
      {...motionProps}
      {...props}
    >
      {content}
    </motion.button>
  );
};

export default Button;
