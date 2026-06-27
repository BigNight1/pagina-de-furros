"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "@/styles/components/navbar.module.css";
import { Sparkles, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`${styles.navContainer} ${scrolled ? styles.navScrolled : "glass"}`}>
        <Link href="/" className={styles.logo}>
          <Sparkles className={styles.logoIcon} size={22} />
          <span>Furry<span className={styles.logoSpan}>Verse</span></span>
        </Link>

        <ul className={styles.navLinks}>
          <li><Link href="#about" className={styles.navLink}>Nosotros</Link></li>
          <li><Link href="#gallery" className={styles.navLink}>Galería</Link></li>
          <li><Link href="#characters" className={styles.navLink}>Personajes</Link></li>
          <li><Link href="#events" className={styles.navLink}>Eventos</Link></li>
          <li><Link href="#blog" className={styles.navLink}>Blog</Link></li>
          <li><Link href="#faq" className={styles.navLink}>FAQ</Link></li>
        </ul>

        <Link href="#join" className={styles.ctaBtn}>
          Explorar Comunidad
        </Link>

        <button className={styles.menuBtn} onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle Menu">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: "fixed",
              top: 96,
              left: "5%",
              width: "90%",
              backgroundColor: "rgba(11, 13, 19, 0.95)",
              border: "1px solid var(--border-glass-glow)",
              borderRadius: 24,
              padding: 24,
              zIndex: 999,
              display: "flex",
              flexDirection: "column",
              gap: 16,
              boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
              backdropFilter: "blur(20px)",
            }}
          >
            <Link href="#about" onClick={() => setMobileMenuOpen(false)} style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: 16, fontWeight: 500 }}>Nosotros</Link>
            <Link href="#gallery" onClick={() => setMobileMenuOpen(false)} style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: 16, fontWeight: 500 }}>Galería</Link>
            <Link href="#characters" onClick={() => setMobileMenuOpen(false)} style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: 16, fontWeight: 500 }}>Personajes</Link>
            <Link href="#events" onClick={() => setMobileMenuOpen(false)} style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: 16, fontWeight: 500 }}>Eventos</Link>
            <Link href="#blog" onClick={() => setMobileMenuOpen(false)} style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: 16, fontWeight: 500 }}>Blog</Link>
            <Link href="#faq" onClick={() => setMobileMenuOpen(false)} style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: 16, fontWeight: 500 }}>FAQ</Link>
            <Link href="#join" onClick={() => setMobileMenuOpen(false)} style={{
              background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
              color: "#fff",
              textAlign: "center",
              padding: 12,
              borderRadius: 16,
              textDecoration: "none",
              fontWeight: 600,
              boxShadow: "0 4px 15px rgba(139, 92, 246, 0.2)",
            }}>
              Unirse Ahora
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
