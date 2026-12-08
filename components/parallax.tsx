"use client";

import { useRef, type ReactNode } from "react";
import { m, LazyMotion, domAnimation, useReducedMotion, useScroll, useTransform } from "framer-motion";

// Scroll-linked vertical drift. Server HTML renders at rest (y = 0), so nothing is hidden without JS.
export function Parallax({
  children,
  distance = 60,
  className = "",
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <LazyMotion features={domAnimation} strict>
      <m.div ref={ref} style={reduce ? undefined : { y }} className={className}>
        {children}
      </m.div>
    </LazyMotion>
  );
}
