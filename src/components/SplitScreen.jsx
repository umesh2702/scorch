'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './SplitScreen.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function SplitScreen() {
  const [activePanel, setActivePanel] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal on scroll
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 40%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.splitScreen} id="split-screen">
      <div className={styles.label}>The Experience</div>

      <div className={styles.container}>
        {/* CEMNT Side */}
        <motion.div
          className={`${styles.panel} ${styles.panelLeft}`}
          animate={{
            flex: activePanel === 'cemnt' ? 1.5 : activePanel === 'scorch' ? 0.7 : 1,
          }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={() => setActivePanel('cemnt')}
          onMouseLeave={() => setActivePanel(null)}
        >
          {/* Background image */}
          <div className={styles.panelBg}>
            <motion.img
              src="/images/cemnt-cafe.png"
              alt="CEMNT Café Interior"
              className={styles.panelImg}
              animate={{
                scale: activePanel === 'cemnt' ? 1.05 : 1,
                opacity: activePanel === 'cemnt' ? 0.5 : 0.2,
              }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          {/* Blue glow */}
          <motion.div
            className={styles.glowBlue}
            animate={{
              opacity: activePanel === 'cemnt' ? 1 : 0,
            }}
            transition={{ duration: 0.6 }}
          />

          {/* Content */}
          <div className={styles.panelContent}>
            <motion.div
              className={styles.panelBrand}
              animate={{
                scale: activePanel === 'cemnt' ? 1.1 : 1,
                color: activePanel === 'cemnt' ? 'var(--accent-blue)' : 'var(--text-primary)',
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              CEMNT
            </motion.div>

            <div className={styles.panelFeatures}>
              {['Coffee', 'Conversations', 'Culture'].map((item, i) => (
                <motion.div
                  key={item}
                  className={styles.featureItem}
                  animate={{
                    x: activePanel === 'cemnt' ? 0 : -20,
                    opacity: activePanel === 'cemnt' ? 1 : 0.5,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: activePanel === 'cemnt' ? i * 0.08 : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <span className={styles.featureDot} style={{ background: 'var(--accent-blue)' }} />
                  {item}
                </motion.div>
              ))}
            </div>

            <motion.div
              className={styles.panelTagline}
              animate={{
                opacity: activePanel === 'cemnt' ? 1 : 0,
                y: activePanel === 'cemnt' ? 0 : 20,
              }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Where ideas brew
            </motion.div>
          </div>

          {/* Accent border */}
          <motion.div
            className={styles.accentLineBlue}
            animate={{
              scaleY: activePanel === 'cemnt' ? 1 : 0,
            }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.div>

        {/* Divider */}
        <div className={styles.divider}>
          <div className={styles.dividerLine} />
          <span className={styles.dividerX}>×</span>
          <div className={styles.dividerLine} />
        </div>

        {/* SCORCH Side */}
        <motion.div
          className={`${styles.panel} ${styles.panelRight}`}
          animate={{
            flex: activePanel === 'scorch' ? 1.5 : activePanel === 'cemnt' ? 0.7 : 1,
          }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={() => setActivePanel('scorch')}
          onMouseLeave={() => setActivePanel(null)}
        >
          {/* Background image */}
          <div className={styles.panelBg}>
            <motion.img
              src="/images/scorch-arena.png"
              alt="SCORCH Pickleball Arena"
              className={styles.panelImg}
              animate={{
                scale: activePanel === 'scorch' ? 1.05 : 1,
                opacity: activePanel === 'scorch' ? 0.5 : 0.2,
              }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          {/* Yellow glow */}
          <motion.div
            className={styles.glowYellow}
            animate={{
              opacity: activePanel === 'scorch' ? 1 : 0,
            }}
            transition={{ duration: 0.6 }}
          />

          {/* Content */}
          <div className={styles.panelContent}>
            <motion.div
              className={styles.panelBrand}
              animate={{
                scale: activePanel === 'scorch' ? 1.1 : 1,
                color: activePanel === 'scorch' ? 'var(--accent-yellow)' : 'var(--text-primary)',
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              SCORCH
            </motion.div>

            <div className={styles.panelFeatures}>
              {['Competition', 'Movement', 'Community'].map((item, i) => (
                <motion.div
                  key={item}
                  className={styles.featureItem}
                  animate={{
                    x: activePanel === 'scorch' ? 0 : 20,
                    opacity: activePanel === 'scorch' ? 1 : 0.5,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: activePanel === 'scorch' ? i * 0.08 : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <span className={styles.featureDot} style={{ background: 'var(--accent-yellow)' }} />
                  {item}
                </motion.div>
              ))}
            </div>

            <motion.div
              className={styles.panelTagline}
              animate={{
                opacity: activePanel === 'scorch' ? 1 : 0,
                y: activePanel === 'scorch' ? 0 : 20,
              }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Where energy ignites
            </motion.div>
          </div>

          {/* Accent border */}
          <motion.div
            className={styles.accentLineYellow}
            animate={{
              scaleY: activePanel === 'scorch' ? 1 : 0,
            }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.div>
      </div>
    </section>
  );
}
