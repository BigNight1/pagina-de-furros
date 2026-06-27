"use client";

import { useEffect, useState, useRef } from "react";
import styles from "@/styles/components/stats.module.css";
import { useInView } from "framer-motion";

function CountUp({ target, duration = 1.5 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = target;
    const totalMiliseconds = duration * 1000;
    const incrementTime = 30; // ms
    const totalSteps = Math.ceil(totalMiliseconds / incrementTime);
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / totalSteps;
      // Cubic ease-out calculation for slower counting near the end
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const nextCount = Math.floor(easeProgress * end);
      
      if (currentStep >= totalSteps) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(nextCount);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [target, duration, isInView]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

export default function Stats() {
  return (
    <section className={styles.statsSection}>
      <div className={styles.statsContainer}>
        <div className={styles.grid}>
          <div className={styles.statCard}>
            <span className={styles.number}>
              <CountUp target={25000} />+
            </span>
            <span className={styles.label}>Miembros Activos</span>
          </div>

          <div className={styles.statCard}>
            <span className={styles.number}>
              <CountUp target={1800} />+
            </span>
            <span className={styles.label}>Artistas y Creadores</span>
          </div>

          <div className={styles.statCard}>
            <span className={styles.number}>
              <CountUp target={120} />+
            </span>
            <span className={styles.label}>Eventos Realizados</span>
          </div>

          <div className={styles.statCard}>
            <span className={styles.number}>
              <CountUp target={450000} />+
            </span>
            <span className={styles.label}>Obras de Arte</span>
          </div>
        </div>
      </div>
    </section>
  );
}
