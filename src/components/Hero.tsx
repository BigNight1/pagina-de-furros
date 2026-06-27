"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "@/styles/components/hero.module.css";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax calculations
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Create smooth spring motions
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Map values for translation/rotation
  const rotateX = useTransform(smoothY, [-300, 300], [8, -8]);
  const rotateY = useTransform(smoothX, [-300, 300], [-8, 8]);
  const transX = useTransform(smoothX, [-300, 300], [-15, 15]);
  const transY = useTransform(smoothY, [-300, 300], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section 
      className={styles.heroSection} 
      ref={containerRef} 
      onMouseMove={handleMouseMove} 
      onMouseLeave={handleMouseLeave}
    >
      <div className={styles.heroBackground}>
        <div className={styles.bgGlow1} />
        <div className={styles.bgGlow2} />
      </div>

      <div className={styles.heroContainer}>
        <motion.div 
          className={styles.heroContent}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className={styles.heroBadge}>
            <Sparkles size={14} />
            <span>Comunidad Furry Premium</span>
          </div>
          <h1 className={styles.heroTitle}>
            Un mundo donde la <span className="text-gradient">creatividad</span> cobra vida
          </h1>
          <p className={styles.heroSubtitle}>
            Conoce artistas, personajes, eventos y una comunidad llena de imaginación. Descubre la magia de la expresión artística furry.
          </p>
          <div className={styles.heroButtons}>
            <Link href="#gallery" className={styles.primaryBtn}>
              Explorar Comunidad <ArrowRight size={16} style={{ display: "inline", marginLeft: 8 }} />
            </Link>
            <Link href="#join" className={styles.secondaryBtn}>
              Crear Cuenta
            </Link>
          </div>
        </motion.div>

        <motion.div 
          className={styles.heroImageContainer}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          style={{ 
            rotateX, 
            rotateY, 
            x: transX,
            y: transY,
            transformStyle: "preserve-3d" 
          }}
        >
          <div className={styles.imageWrapper}>
            <Image 
              src="/images/hero_furry.png" 
              alt="Cyber Furry Character Mascot" 
              fill
              priority
              className={styles.heroFurryImg}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
