import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  imageRevealVariants,
  lineExpandVariants,
  sectionRevealVariants,
  sectionSlideLeftVariants,
  sectionSlideRightVariants,
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_CONFIG,
} from '../../animations/motionVariants';

interface MotionSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  ariaLabel?: string;
}

export function MotionSection({ children, className = '', id, ariaLabel }: MotionSectionProps) {
  return (
    <motion.section
      id={id}
      aria-label={ariaLabel}
      variants={sectionRevealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className={className}
    >
      {children}
    </motion.section>
  );
}

interface MotionBlockProps {
  children: ReactNode;
  variant?: 'up' | 'left' | 'right' | 'image';
  className?: string;
  delay?: number;
}

export function MotionBlock({
  children,
  variant = 'up',
  className = '',
  delay = 0,
}: MotionBlockProps) {
  const variantMap = {
    up: sectionRevealVariants,
    left: sectionSlideLeftVariants,
    right: sectionSlideRightVariants,
    image: imageRevealVariants,
  };

  return (
    <motion.div
      variants={variantMap[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      transition={delay > 0 ? { delay } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MotionStaggerGridProps {
  children: ReactNode;
  className?: string;
}

export function MotionStaggerGrid({ children, className = '' }: MotionStaggerGridProps) {
  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MotionStaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function MotionStaggerItem({ children, className = '' }: MotionStaggerItemProps) {
  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  );
}

export function MotionRule({ className = '' }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      variants={lineExpandVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className={`origin-left ${className}`}
    />
  );
}
