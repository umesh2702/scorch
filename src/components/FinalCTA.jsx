'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './FinalCTA.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title reveal
      gsap.fromTo(
        `.${styles.title}`,
        { y: 80, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'top 35%',
            scrub: 0.5,
          },
        }
      );

      // Subtitle
      gsap.fromTo(
        `.${styles.subtitle}`,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'top 30%',
            scrub: 0.5,
          },
        }
      );

      // CTA button
      gsap.fromTo(
        `.${styles.ctaWrapper}`,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 50%',
            end: 'top 25%',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.finalCta} id="final-cta">
      {/* Background glow */}
      <div className={styles.bgGlow} />
      <div className={styles.noiseOverlay} />

      <div className={styles.content}>
        <h2 className={styles.title}>
          <span className={styles.line1}>Different experiences.</span>
          <span className={styles.line2}>One community.</span>
        </h2>

        <p className={styles.subtitle}>
          Where coffee meets competition. Where people become a movement.
        </p>

        <div className={styles.ctaWrapper}>
          <motion.a
            href="#"
            className={styles.ctaButton}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className={styles.ctaText}>
              Visit CEMNT × SCORCH
            </span>
            <span className={styles.ctaArrow}>→</span>
          </motion.a>
        </div>

        {/* Footer */}
        <footer className={styles.footer}>
          <div className={styles.footerBrand}>
            <span className={styles.footerCemnt}>CEMNT</span>
            <span className={styles.footerX}>×</span>
            <span className={styles.footerScorch}>SCORCH</span>
          </div>
          <div className={styles.footerLinks}>
            <a href="#" className={styles.footerLink}>Instagram</a>
            <span className={styles.footerDot}>·</span>
            <a href="#" className={styles.footerLink}>Contact</a>
            <span className={styles.footerDot}>·</span>
            <a href="#" className={styles.footerLink}>Location</a>
          </div>
          <p className={styles.footerCopy}>
            © 2026 CEMNT × SCORCH. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
}
