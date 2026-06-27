"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import styles from "@/styles/components/testimonials.module.css";
import { motion, AnimatePresence } from "framer-motion";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Mochi RedPanda",
    role: "Artista Digital Freelance",
    quote: "“FurryVerse ha cambiado las reglas del juego para mí. Logré conectar con comisionistas increíbles de todo el mundo y el ambiente de respeto y apoyo mutuo dentro de la comunidad es único en internet.”",
    avatar: "/images/about_furry.png",
  },
  {
    id: 2,
    name: "Kaelen Wolf",
    role: "Líder de Desarrollo y Modelador 3D",
    quote: "“Como desarrollador e ilustrador, siempre soñé con una plataforma moderna, fluida y con un diseño estético impecable para nuestro fandom. FurryVerse ofrece exactamente eso: profesionalismo y diversión en un solo lugar.”",
    avatar: "/images/char_kaelen.png",
  },
  {
    id: 3,
    name: "Lyra Cat",
    role: "Ilustradora Cósmica y Creadora de Personajes",
    quote: "“El flujo de trabajo es comodísimo. Mis portfolios destacan gracias a su interfaz de glassmorphism premium. Los eventos virtuales son súper inmersivos y atraen a muchísimos nuevos coleccionistas.”",
    avatar: "/images/char_lyra.png",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.testimonialsSection}>
      <div className={styles.bgGlow} />

      <div className={styles.testimonialsContainer}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Testimonios del Fandom</span>
          <h2 className={styles.title}>¿Qué dice la comunidad?</h2>
        </div>

        <div className={styles.carouselWrapper}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className={styles.testimonialCard}
            >
              <p className={styles.quote}>{TESTIMONIALS[activeIndex].quote}</p>
              
              <div className={styles.userInfo}>
                <div className={styles.avatarWrapper}>
                  <Image
                    src={TESTIMONIALS[activeIndex].avatar}
                    alt={TESTIMONIALS[activeIndex].name}
                    fill
                    className={styles.avatar}
                  />
                </div>
                <div className={styles.details}>
                  <h4 className={styles.name}>{TESTIMONIALS[activeIndex].name}</h4>
                  <p className={styles.role}>{TESTIMONIALS[activeIndex].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className={styles.indicators}>
          {TESTIMONIALS.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === activeIndex ? styles.dotActive : ""}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Ver testimonio ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
