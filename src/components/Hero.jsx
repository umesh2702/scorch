'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import styles from './Hero.module.css';

const headline = "FOR THE PEOPLE OF THE CONCRETE JUNGLE";

export default function Hero() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax on the background texture
      gsap.to(`.${styles.textureBg}`, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Fade out hero content on scroll
      gsap.to(`.${styles.content}`, {
        opacity: 0,
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '60% top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const words = headline.split(' ');

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.5,
      },
    },
  };

  const wordVariants = {
    hidden: {
      y: 120,
      opacity: 0,
      rotateX: 40,
    },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section ref={sectionRef} className={styles.hero} id="hero">
      {/* Concrete texture background */}
      <div className={styles.textureBg}>
        <img
          src="/images/concrete-texture.png"
          alt=""
          className={styles.textureImg}
        />
      </div>

      {/* Noise grain overlay */}
      <div className={styles.noiseOverlay} />

      {/* Gradient overlays */}
      <div className={styles.gradientBottom} />
      <div className={styles.gradientVignette} />

      {/* Content */}
      <div className={styles.content}>
        {/* Brand mark */}
        <motion.div
          className={styles.brandMark}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className={styles.brandCemnt}>CEMNT</span>
          <span className={styles.brandX}>×</span>
          <span className={styles.brandScorch}>SCORCH</span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          ref={textRef}
          className={styles.headline}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {words.map((word, i) => (
            <span key={i} className={styles.wordWrapper}>
              <motion.span
                className={styles.word}
                variants={wordVariants}
                style={{ display: 'inline-block' }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        {/* Scroll indicator */}
        <motion.div
          className={styles.scrollIndicator}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <span className={styles.scrollText}>Scroll</span>
          <div className={styles.scrollLine}>
            <div className={styles.scrollDot} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
