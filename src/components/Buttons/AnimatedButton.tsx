import type { ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'navy' | 'outline-dark' | 'outline-light';

interface BaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

interface ButtonAsLink extends BaseProps {
  to: string;
  onClick?: never;
  type?: never;
  disabled?: never;
}

interface ButtonAsButton extends BaseProps, Omit<HTMLMotionProps<'button'>, 'children' | 'className'> {
  to?: never;
}

type AnimatedButtonProps = ButtonAsLink | ButtonAsButton;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#D93325] text-white border border-[#D93325] hover:bg-[#B8261A] hover:border-[#B8261A]',
  secondary:
    'bg-white text-[#14337A] border border-[#E5E7EB] hover:border-[#14337A] hover:bg-[#F5F7FA]',
  navy:
    'bg-[#14337A] text-white border border-[#14337A] hover:bg-[#0E2458] hover:border-[#0E2458]',
  'outline-dark':
    'bg-transparent text-black border border-[#E5E7EB] hover:border-[#14337A] hover:text-[#14337A]',
  'outline-light':
    'bg-transparent text-white border border-white/35 hover:bg-white hover:text-[#14337A] hover:border-white',
};

export function AnimatedButton(props: AnimatedButtonProps) {
  const { variant = 'primary', children, className = '' } = props;

  const baseClass =
    'inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-md px-6 py-3 text-sm font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14337A] disabled:cursor-not-allowed disabled:opacity-60';

  const combinedClass = `${baseClass} ${VARIANT_CLASSES[variant]} ${className}`;

  if ('to' in props && props.to) {
    return (
      <motion.div
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.15 }}
        className="inline-flex"
      >
        <Link to={props.to} className={combinedClass}>
          {children}
        </Link>
      </motion.div>
    );
  }

  const { to: _to, variant: _variant, children: _children, className: _className, ...buttonAttrs } =
    props as ButtonAsButton & { to?: string };

  return (
    <motion.button
      whileHover={buttonAttrs.disabled ? undefined : { y: -1 }}
      whileTap={buttonAttrs.disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.15 }}
      className={combinedClass}
      {...buttonAttrs}
    >
      {children}
    </motion.button>
  );
}
