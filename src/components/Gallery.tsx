"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "@/styles/components/gallery.module.css";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface GalleryItem {
  id: number;
  src: string;
  title: string;
  artist: string;
  category: "digital" | "characters" | "fanart" | "commissions";
  categoryLabel: string;
}

const ITEMS: GalleryItem[] = [
  {
    id: 1,
    src: "/images/gallery_digital.png",
    title: "Celestial Voyage",
    artist: "Astra Nebula",
    category: "digital",
    categoryLabel: "Arte Digital",
  },
  {
    id: 2,
    src: "/images/gallery_character.png",
    title: "Streetwear Fennec",
    artist: "Zephyr Vibe",
    category: "characters",
    categoryLabel: "Personajes",
  },
  {
    id: 3,
    src: "/images/hero_furry.png",
    title: "Neon Sentinel",
    artist: "Kaelen Cyber",
    category: "characters",
    categoryLabel: "Personajes",
  },
  {
    id: 4,
    src: "/images/about_furry.png",
    title: "Creative Spark",
    artist: "Mochi Panda",
    category: "fanart",
    categoryLabel: "Fan Art",
  },
  {
    id: 5,
    src: "/images/char_kaelen.png",
    title: "Cyber Wolf Portrait",
    artist: "Volt Sketch",
    category: "commissions",
    categoryLabel: "Comisiones",
  },
  {
    id: 6,
    src: "/images/char_lyra.png",
    title: "Nebula Cat",
    artist: "Cosmic Whispers",
    category: "characters",
    categoryLabel: "Personajes",
  },
];

export default function Gallery() {
  const [filter, setFilter] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems = filter === "all" ? ITEMS : ITEMS.filter(item => item.category === filter);

  return (
    <section id="gallery" className={styles.gallerySection}>
      <div className={styles.galleryContainer}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Galería del Fandom</span>
          <h2 className={styles.title}>Galería de Arte</h2>
        </div>

        <div className={styles.filterBar}>
          <button 
            className={`${styles.filterBtn} ${filter === "all" ? styles.filterBtnActive : ""}`}
            onClick={() => setFilter("all")}
          >
            Todo
          </button>
          <button 
            className={`${styles.filterBtn} ${filter === "digital" ? styles.filterBtnActive : ""}`}
            onClick={() => setFilter("digital")}
          >
            Arte Digital
          </button>
          <button 
            className={`${styles.filterBtn} ${filter === "characters" ? styles.filterBtnActive : ""}`}
            onClick={() => setFilter("characters")}
          >
            Personajes
          </button>
          <button 
            className={`${styles.filterBtn} ${filter === "fanart" ? styles.filterBtnActive : ""}`}
            onClick={() => setFilter("fanart")}
          >
            Fan Art
          </button>
          <button 
            className={`${styles.filterBtn} ${filter === "commissions" ? styles.filterBtnActive : ""}`}
            onClick={() => setFilter("commissions")}
          >
            Comisiones
          </button>
        </div>

        <motion.div layout className={styles.galleryGrid}>
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={styles.galleryCard}
                onClick={() => setSelectedItem(item)}
              >
                <div className={styles.cardCategory}>{item.categoryLabel}</div>
                <Image 
                  src={item.src} 
                  alt={item.title} 
                  fill
                  className={styles.galleryImg}
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                />
                <div className={styles.overlay}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardArtist}>por {item.artist}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            className={styles.lightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
          >
            <button className={styles.lightboxClose} onClick={() => setSelectedItem(null)} aria-label="Cerrar vista de imagen">
              <X size={24} />
            </button>

            <motion.div 
              className={styles.lightboxContent}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.lightboxImgWrapper}>
                <Image 
                  src={selectedItem.src} 
                  alt={selectedItem.title} 
                  fill 
                  style={{ objectFit: "contain" }}
                />
              </div>
              <div className={styles.lightboxInfo}>
                <h3 className={styles.lightboxTitle}>{selectedItem.title}</h3>
                <p className={styles.lightboxArtist}>por {selectedItem.artist} ({selectedItem.categoryLabel})</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
