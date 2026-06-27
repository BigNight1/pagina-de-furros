"use client";

import Link from "next/link";
import styles from "@/styles/components/footer.module.css";
import { Sparkles, MessageSquare, Send } from "lucide-react";
import React, { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.bgGlow} />

      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.col}>
            <Link href="/" className={styles.logo}>
              <Sparkles size={22} style={{ color: "var(--color-primary)" }} />
              <span>Furry<span className={styles.logoSpan}>Verse</span></span>
            </Link>
            <p className={styles.desc}>
              Uniendo artistas, coleccionistas y entusiastas del furry fandom en un espacio inmersivo y profesional diseñado para la libre expresión.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink} aria-label="Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Discord">
                <MessageSquare size={18} />
              </a>
              <a href="#" className={styles.socialLink} aria-label="GitHub">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
                  <path d="M9 18c-4.51 2-5-2-7-2"/>
                </svg>
              </a>
            </div>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Navegación</h4>
            <ul className={styles.links}>
              <li><Link href="#about" className={styles.link}>Nosotros</Link></li>
              <li><Link href="#gallery" className={styles.link}>Galería</Link></li>
              <li><Link href="#characters" className={styles.link}>Personajes</Link></li>
              <li><Link href="#events" className={styles.link}>Eventos</Link></li>
            </ul>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Recursos</h4>
            <ul className={styles.links}>
              <li><Link href="#blog" className={styles.link}>Blog de Noticias</Link></li>
              <li><Link href="#faq" className={styles.link}>Preguntas Frecuentes</Link></li>
              <li><a href="#" className={styles.link}>Guía de Estilo</a></li>
              <li><a href="#" className={styles.link}>Normas de Convivencia</a></li>
            </ul>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Boletín Semanal</h4>
            <p className={styles.desc}>Suscríbete para recibir notificaciones sobre comisiones y eventos.</p>
            <form className={styles.newsletterForm} onSubmit={handleSubscribe}>
              <div className={styles.inputGroup}>
                <input
                  type="email"
                  placeholder="Tu correo electrónico"
                  className={styles.input}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className={styles.submitBtn} aria-label="Suscribirse">
                  <Send size={16} />
                </button>
              </div>
              {subscribed && (
                <p style={{ fontSize: 13, color: "var(--color-accent)", fontWeight: 600 }}>
                  ¡Gracias por suscribirte!
                </p>
              )}
            </form>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} FurryVerse. Todos los derechos reservados. Diseñado para el Fandom.
          </p>
          <div className={styles.legalLinks}>
            <a href="#" className={styles.legalLink}>Privacidad</a>
            <a href="#" className={styles.legalLink}>Términos</a>
            <a href="#" className={styles.legalLink}>Contacto</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
