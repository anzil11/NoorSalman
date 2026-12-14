import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { pageTransitionVariants } from '../../animations/motionVariants';

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      variants={pageTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-[calc(100vh-4rem)]"
    >
      {children}
    </motion.div>
  );
}
