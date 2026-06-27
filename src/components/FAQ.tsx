"use client";

import { useState } from "react";
import styles from "@/styles/components/faq.module.css";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    id: 1,
    question: "¿Cómo puedo registrarme y subir mi arte?",
    answer: "¡Es muy fácil! Haz click en 'Crear Cuenta' en el Hero, completa tus datos (o conéctate vía Discord) y tendrás acceso inmediato a tu dashboard. Desde allí podrás subir tu portfolio de arte, categorizar tus dibujos e indicar si tienes comisiones abiertas.",
  },
  {
    id: 2,
    question: "¿Es necesario pagar una membresía?",
    answer: "No, el registro y el uso básico de la plataforma son 100% gratuitos. Ofrecemos una membresía opcional premium llamada 'Verse Gold' que otorga insignias exclusivas en tu perfil, mayor visibilidad en la sección de destacados y la posibilidad de subir imágenes en calidad original sin compresión.",
  },
  {
    id: 3,
    question: "¿Cómo funcionan las comisiones en FurryVerse?",
    answer: "FurryVerse actúa como vitrina. Los artistas configuran su hoja de precios, tipos de dibujo permitidos y su cola de trabajo en su perfil. Los coleccionistas pueden contactar directamente al artista a través de nuestro chat interno y realizar el acuerdo. Próximamente integraremos pagos seguros.",
  },
  {
    id: 4,
    question: "¿Cuáles son las normas de convivencia básicas?",
    answer: "Fomentamos una comunidad amigable y profesional. Exigimos respeto mutuo, el uso obligatorio de etiquetas NSFW para contenido maduro y prohibimos el robo de arte (art theft), calcos no autorizados y el acoso. Contamos con un equipo de moderación activo 24/7.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className={styles.faqSection}>
      <div className={styles.bgGlow} />

      <div className={styles.faqContainer}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Preguntas Frecuentes</span>
          <h2 className={styles.title}>FAQ del Proyecto</h2>
        </div>

        <div className={styles.accordionList}>
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className={styles.accordionItem}>
                <button 
                  className={styles.accordionHeader}
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.question}>{faq.question}</span>
                  <ChevronDown className={`${styles.icon} ${isOpen ? styles.iconActive : ""}`} size={20} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className={styles.answerWrapper}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className={styles.answer}>{faq.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
