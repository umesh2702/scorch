'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Ecosystem.module.css';

gsap.registerPlugin(ScrollTrigger);

const words = [
  { text: 'Meet.', color: 'var(--accent-blue)' },
  { text: 'Play.', color: 'var(--accent-yellow)' },
  { text: 'Refuel.', color: 'var(--accent-blue)' },
  { text: 'Repeat.', color: 'var(--accent-yellow)' },
];

export default function Ecosystem() {
  const sectionRef = useRef(null);
  const wordsRef = useRef([]);
  const lineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate each word on scroll
      wordsRef.current.forEach((word, i) => {
        gsap.fromTo(
          word,
          {
            y: 80,
            opacity: 0,
            scale: 0.9,
            filter: 'blur(8px)',
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            filter: 'blur(0px)',
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: `${15 + i * 15}% bottom`,
              end: `${35 + i * 15}% bottom`,
              scrub: 0.8,
            },
          }
        );
      });

      // Divider line animation
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: '20% bottom',
            end: '50% bottom',
            scrub: true,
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
            start: '60% bottom',
            end: '80% bottom',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.ecosystem} id="ecosystem">
      <div className={styles.bgLines}>
        {[...Array(5)].map((_, i) => (
          <div key={i} className={styles.bgLine} />
        ))}
      </div>

      <div className={styles.content}>
        <div className={styles.label}>The Ecosystem</div>

        <div className={styles.wordsContainer}>
          {words.map((word, i) => (
            <span
              key={i}
              ref={(el) => (wordsRef.current[i] = el)}
              className={styles.word}
              style={{ color: word.color }}
            >
              {word.text}
            </span>
          ))}
        </div>

        <div ref={lineRef} className={styles.dividerLine} />

        <p className={styles.subtitle}>
          One space. Two experiences. Infinite connections.
        </p>
      </div>
    </section>
  );
}
