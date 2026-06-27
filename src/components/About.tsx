"use client";

import Image from "next/image";
import styles from "@/styles/components/about.module.css";
import { motion } from "framer-motion";
import { Users, Eye, Feather, Heart } from "lucide-react";

export default function About() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  } as const;

  return (
    <section id="about" className={styles.aboutSection}>
      <div className={styles.bgGlow} />

      <div className={styles.aboutContainer}>
        <motion.div
          className={styles.aboutGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className={styles.aboutContent} variants={itemVariants}>
            <span className={styles.subtitle}>¿Quiénes Somos?</span>
            <h2 className={styles.title}>
              Uniendo imaginación y arte en una <span className="text-gradient">comunidad global</span>
            </h2>
            <p className={styles.text}>
              FurryVerse es un espacio dedicado a la expresión libre, la creatividad y la inclusión. 
              Nuestra misión es empoderar a artistas y entusiastas del furry fandom, ofreciendo una plataforma 
              donde sus personajes, historias y creaciones puedan brillar con luz propia.
            </p>

            <div className={styles.featuresGrid}>
              <div className={styles.featureCard}>
                <Users className={styles.featureIcon} size={24} />
                <h3 className={styles.featureTitle}>Comunidad Inclusiva</h3>
                <p className={styles.featureText}>
                  Un lugar seguro y amigable para todos. Celebramos la diversidad y la identidad de cada miembro.
                </p>
              </div>

              <div className={styles.featureCard}>
                <Feather className={styles.featureIcon} size={24} />
                <h3 className={styles.featureTitle}>Expresión Artística</h3>
                <p className={styles.featureText}>
                  Desde ilustraciones digitales hasta literatura y fursuits. Fomentamos el crecimiento de tu talento.
                </p>
              </div>

              <div className={styles.featureCard}>
                <Eye className={styles.featureIcon} size={24} />
                <h3 className={styles.featureTitle}>Visibilidad y Eventos</h3>
                <p className={styles.featureText}>
                  Organizamos y promovemos galerías de arte, comisiones, eventos online y convenciones presenciales.
                </p>
              </div>

              <div className={styles.featureCard}>
                <Heart className={styles.featureIcon} size={24} />
                <h3 className={styles.featureTitle}>Apoyo Mutuo</h3>
                <p className={styles.featureText}>
                  Conectamos a creadores con coleccionistas y fans, construyendo relaciones profesionales y de amistad.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className={styles.aboutImageContainer}
            variants={itemVariants}
          >
            <div className={styles.imageWrapper}>
              <Image
                src="/images/about_furry.png"
                alt="Furry Artists Collaborating"
                fill
                className={styles.aboutImg}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
