"use client";

import { useEffect, useState } from "react";
import styles from "@/styles/components/events.module.css";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

interface EventItem {
  id: number;
  date: string;
  title: string;
  desc: string;
  type: "left" | "right";
}

const EVENTS: EventItem[] = [
  {
    id: 1,
    date: "15 Octubre, 2026",
    title: "FurCon 2026: Renacer de la Fantasía",
    desc: "Nuestra convención anual más grande del año. Stands de artistas, desfile de fursuits, paneles interactivos, talleres prácticos de costura e ilustración y fiesta electrónica al cierre.",
    type: "left",
  },
  {
    id: 2,
    date: "05 Noviembre, 2026",
    title: "Digital Art & VR Expo",
    desc: "Exhibición completamente online en entornos virtualizados. Salas 3D para recorrer con cascos de Realidad Virtual, sorteos en vivo y paneles con los ilustradores más influyentes del fandom.",
    type: "right",
  },
  {
    id: 3,
    date: "12 Diciembre, 2026",
    title: "Community Winter Meetup",
    desc: "Reunión comunitaria presencial al aire libre para cerrar el año. Espacio picnic, dinámicas de grupo, fotografía grupal y la oportunidad perfecta para estrenar tu fursuit.",
    type: "left",
  },
];

export default function Events() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Target date: October 15, 2026
    const targetDate = new Date("2026-10-15T09:00:00").getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="events" className={styles.eventsSection}>
      <div className={styles.bgGlow} />

      <div className={styles.eventsContainer}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Actividades y Encuentros</span>
          <h2 className={styles.title}>Próximos Eventos</h2>
        </div>

        {/* Countdown Widget */}
        <div className={styles.countdownWidget}>
          <div className={styles.countdownTitle}>Cuenta regresiva para FurCon 2026</div>
          <div className={styles.countdownTimer}>
            <div className={styles.timeSegment}>
              <span className={styles.timeNumber}>{timeLeft.days.toString().padStart(2, "0")}</span>
              <span className={styles.timeLabel}>Días</span>
            </div>
            <div className={styles.timeSegment}>
              <span className={styles.timeNumber}>{timeLeft.hours.toString().padStart(2, "0")}</span>
              <span className={styles.timeLabel}>Horas</span>
            </div>
            <div className={styles.timeSegment}>
              <span className={styles.timeNumber}>{timeLeft.minutes.toString().padStart(2, "0")}</span>
              <span className={styles.timeLabel}>Min</span>
            </div>
            <div className={styles.timeSegment}>
              <span className={styles.timeNumber}>{timeLeft.seconds.toString().padStart(2, "0")}</span>
              <span className={styles.timeLabel}>Seg</span>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className={styles.timeline}>
          {EVENTS.map((event, index) => (
            <motion.div
              key={event.id}
              className={`${styles.timelineItem} ${event.type === "left" ? styles.timelineItemLeft : styles.timelineItemRight}`}
              initial={{ opacity: 0, x: event.type === "left" ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className={styles.dot} />
              <div className={styles.eventCard}>
                <div className={styles.eventDate}>
                  <Calendar size={12} style={{ display: "inline-block", marginRight: 6, verticalAlign: "middle" }} />
                  {event.date}
                </div>
                <h3 className={styles.eventTitle}>{event.title}</h3>
                <p className={styles.eventDesc}>{event.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
