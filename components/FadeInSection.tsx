// components/FadeInSection.tsx
"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

type FadeInSectionProps = HTMLMotionProps<"section"> & {
  delay?: number;
};

export function FadeInSection({
  children,
  delay = 0,
  className,
  ...rest
}: FadeInSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay }}
      className={className}
      {...rest}
    >
      {children}
    </motion.section>
  );
}
