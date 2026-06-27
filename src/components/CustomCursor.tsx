"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  // Outer circle positions (with spring physics for lag effect)
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Inner dot positions (instant follow)
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 220, mass: 0.8 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      // Offset by half of cursor width/height to center it
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
      
      dotX.set(e.clientX - 4);
      dotY.set(e.clientY - 4);
      
      if (!visible) setVisible(true);
    };

    window.addEventListener("mousemove", moveCursor);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("button") ||
        target.closest("a") ||
        target.classList.contains("cursor-hover")
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener("mouseover", handleMouseOver);

    const handleMouseLeave = () => {
      setVisible(false);
    };
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", () => setVisible(true));

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cursorX, cursorY, dotX, dotY, visible]);

  if (typeof window === "undefined" || !visible) return null;

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          x: cursorXSpring,
          y: cursorYSpring,
          width: 32,
          height: 32,
          borderRadius: "50%",
          border: hovered ? "1.5px solid var(--color-tertiary)" : "1.5px solid var(--color-primary)",
          boxShadow: hovered ? "0 0 15px rgba(236, 72, 153, 0.4)" : "none",
          pointerEvents: "none",
          zIndex: 99999,
        }}
        animate={{
          scale: hovered ? 1.6 : 1,
          backgroundColor: hovered ? "rgba(236, 72, 153, 0.05)" : "rgba(59, 130, 246, 0)",
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.2 }}
      />
      {/* Inner Dot */}
      <motion.div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          x: dotX,
          y: dotY,
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: hovered ? "var(--color-tertiary)" : "var(--color-primary)",
          pointerEvents: "none",
          zIndex: 99999,
        }}
      />
    </>
  );
}
