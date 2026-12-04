"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { RollingNumber } from "@/components/cult/rolling-number";

// Números que no van pegados a una letra (así "m3" no se anima).
const NUMBER = /((?<![A-Za-z])\d[\d,]*(?:\.\d+)?)/g;

function Roll({ token }: { token: string }) {
  const target = parseFloat(token.replace(/,/g, ""));
  const grouped = token.includes(",");
  const [value, setValue] = useState(0);
  useEffect(() => {
    const id = setTimeout(() => setValue(target), 60);
    return () => clearTimeout(id);
  }, [target]);
  return (
    <RollingNumber
      value={value}
      stiffness={90}
      damping={24}
      format={(n) => (grouped ? Math.round(n).toLocaleString("en-US") : String(Math.round(n)))}
    />
  );
}

/**
 * Muestra el texto tal cual (también en el servidor y sin JS) y, cuando entra en pantalla,
 * hace rodar sus cifras desde 0 con RollingNumber de cult-ui.
 */
export function CountUp({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  const animate = inView && !reduce;

  return (
    <span ref={ref} className="tabular-nums">
      {animate
        ? text
            .split(NUMBER)
            .map((part, i) => (i % 2 ? <Roll key={i} token={part} /> : part))
        : text}
    </span>
  );
}
