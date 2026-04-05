"use client";

import { motion, useInView } from "framer-motion";
import { useRef, ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  duration?: number;
  className?: string;
}

export default function AnimatedSection({
  children,
  delay = 0,
  direction = "up",
  distance = 30,
  duration = 0.6,
  className = ""
}: AnimatedSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const getInitialProps = () => {
    switch (direction) {
      case "up": return { opacity: 0, y: distance };
      case "down": return { opacity: 0, y: -distance };
      case "left": return { opacity: 0, x: distance };
      case "right": return { opacity: 0, x: -distance };
      case "none": return { opacity: 0 };
      default: return { opacity: 0, y: distance };
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={getInitialProps()}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : getInitialProps()}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.33, 1, 0.68, 1] // ease-out
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
