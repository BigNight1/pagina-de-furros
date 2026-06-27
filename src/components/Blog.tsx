"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "@/styles/components/blog.module.css";
import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";

interface Post {
  id: number;
  title: string;
  desc: string;
  category: string;
  date: string;
  readTime: string;
  cover: string;
}

const POSTS: Post[] = [
  {
    id: 1,
    title: "Guía Completa para Dibujo Digital Anthro",
    desc: "Aprende los fundamentos de anatomía animal aplicada, el uso de texturas de pelaje realistas y esquemas de color vibrantes para hacer brillar a tus fursonas.",
    category: "Tutoriales",
    date: "Jun 20, 2026",
    readTime: "5 min",
    cover: "/images/gallery_digital.png",
  },
  {
    id: 2,
    title: "El Arte del Fursuiting: Concepto y Creación",
    desc: "Exploramos los secretos detrás del diseño de cabezas con base impresa en 3D, el patronaje de pelaje sintético y la integración de electrónica en los ojos.",
    category: "Creación",
    date: "Jun 15, 2026",
    readTime: "8 min",
    cover: "/images/about_furry.png",
  },
  {
    id: 3,
    title: "Entrevista a Kaelen: Diseñando en el Futuro",
    desc: "Hablamos con uno de los artistas más reconocidos sobre la integración de tecnologías holográficas y estéticas cyberpunk dentro del arte furry moderno.",
    category: "Entrevistas",
    date: "Jun 08, 2026",
    readTime: "6 min",
    cover: "/images/hero_furry.png",
  },
];

export default function Blog() {
  return (
    <section id="blog" className={styles.blogSection}>
      <div className={styles.bgGlow} />

      <div className={styles.blogContainer}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Novedades y Artículos</span>
          <h2 className={styles.title}>Blog de la Comunidad</h2>
        </div>

        <div className={styles.grid}>
          {POSTS.map((post, index) => (
            <motion.article 
              key={post.id}
              className={styles.blogCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className={styles.imageWrapper}>
                <Image 
                  src={post.cover} 
                  alt={post.title}
                  fill
                  className={styles.cardImg}
                />
              </div>

              <div className={styles.cardContent}>
                <div className={styles.cardMeta}>
                  <span className={styles.category}>{post.category}</span>
                  <div className={styles.metaRight}>
                    <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <Calendar size={12} /> {post.date}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <Clock size={12} /> {post.readTime}
                    </span>
                  </div>
                </div>

                <Link href={`/blog/${post.id}`} style={{ textDecoration: "none" }}>
                  <h3 className={styles.cardTitle}>{post.title}</h3>
                </Link>

                <p className={styles.cardDesc}>{post.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
