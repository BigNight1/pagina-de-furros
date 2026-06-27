"use client";

import { useRef } from "react";
import Image from "next/image";
import styles from "@/styles/components/characters.module.css";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface Character {
  id: number;
  name: string;
  species: string;
  description: string;
  popularity: number;
  avatar: string;
}

const CHARACTERS: Character[] = [
  {
    id: 1,
    name: "Kaelen",
    species: "Lobo Siberiano (Cyber)",
    description: "Un lobo del mañana con prótesis mecánicas y pelaje neón. Experto en tecnología holográfica e inteligencia artificial.",
    popularity: 92,
    avatar: "/images/char_kaelen.png",
  },
  {
    id: 2,
    name: "Lyra",
    species: "Gata Cósmica",
    description: "Su pelaje refleja galaxias lejanas. Viajera del espacio con la habilidad de materializar nebulosas y manipular polvo estelar.",
    popularity: 88,
    avatar: "/images/char_lyra.png",
  },
  {
    id: 3,
    name: "Zephyr",
    species: "Zorro Fennec (Urbano)",
    description: "Un zorro fennec con estilo callejero inigualable. Amante del arte digital, la música lofi y las zapatillas de diseñador.",
    popularity: 95,
    avatar: "/images/gallery_character.png",
  },
];

function Card({ char }: { char: Character }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 200 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className={styles.card3dContainer} ref={cardRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <motion.div 
        className={styles.card}
        style={{ rotateX, rotateY }}
      >
        <div className={styles.avatarWrapper}>
          <Image 
            src={char.avatar} 
            alt={char.name} 
            fill
            className={styles.avatar}
          />
        </div>
        <h3 className={styles.name}>{char.name}</h3>
        <span className={styles.species}>{char.species}</span>
        <p className={styles.description}>{char.description}</p>
        
        <div className={styles.popularityContainer}>
          <div className={styles.popularityHeader}>
            <span>Popularidad</span>
            <span className={styles.popularityVal}>{char.popularity}%</span>
          </div>
          <div className={styles.popularityBar}>
            <motion.div 
              className={styles.popularityFill} 
              initial={{ width: 0 }}
              whileInView={{ width: `${char.popularity}%` }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
              viewport={{ once: true }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Characters() {
  return (
    <section id="characters" className={styles.charactersSection}>
      <div className={styles.bgGlow} />

      <div className={styles.charactersContainer}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Personajes Destacados</span>
          <h2 className={styles.title}>Conoce a Nuestras Estrellas</h2>
        </div>

        <div className={styles.grid}>
          {CHARACTERS.map(char => (
            <Card key={char.id} char={char} />
          ))}
        </div>
      </div>
    </section>
  );
}
