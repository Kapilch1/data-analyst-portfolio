"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 28, stiffness: 320, mass: 0.4 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  const ringX = useSpring(cursorX, { damping: 20, stiffness: 150 });
  const ringY = useSpring(cursorY, { damping: 20, stiffness: 150 });

  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 768px)").matches);
    if (window.matchMedia("(max-width: 768px)").matches) return;

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement;
      setIsPointer(
        !!target.closest("a, button, [role='button'], input, textarea, .cursor-pointer")
      );
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isMobile) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]">
      <motion.div
        className="absolute rounded-full bg-white mix-blend-difference"
        style={{
          x,
          y,
          width: isPointer ? 10 : 8,
          height: isPointer ? 10 : 8,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ width: { duration: 0.2 }, height: { duration: 0.2 } }}
      />
      <motion.div
        className="absolute rounded-full border border-signal-blue/70"
        style={{
          x: ringX,
          y: ringY,
          width: isPointer ? 56 : 36,
          height: isPointer ? 56 : 36,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? (isPointer ? 0.9 : 0.5) : 0,
          boxShadow: isPointer
            ? "0 0 30px rgba(79,140,255,0.45)"
            : "0 0 16px rgba(79,140,255,0.25)",
        }}
        transition={{ width: { duration: 0.25 }, height: { duration: 0.25 } }}
      />
    </div>
  );
}
