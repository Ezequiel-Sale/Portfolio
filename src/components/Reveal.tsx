"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Retraso en segundos, para escalonar cards de una misma fila. */
  delay?: number;
  as?: "div" | "li";
};

/**
 * Aparece (fade in + leve subida) al entrar en pantalla y
 * se desvanece al salir, tanto scrolleando hacia abajo como hacia arriba.
 * Respeta "reducir movimiento" del sistema operativo.
 */
const Reveal = ({ children, className, delay = 0, as = "div" }: RevealProps) => {
  const reduce = useReducedMotion();
  const Tag = as === "li" ? motion.li : motion.div;

  if (reduce) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
