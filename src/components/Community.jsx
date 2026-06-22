'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Community.module.css';

gsap.registerPlugin(ScrollTrigger);

const images = [
  {
    src: '/images/community-cafe.png',
    alt: 'Friends connecting over coffee at CEMNT',
    caption: 'Where conversations turn into connections',
  },
  {
    src: '/images/community-sport.png',
    alt: 'Players celebrating at SCORCH',
    caption: 'Where competition builds camaraderie',
  },
  {
    src: '/images/community-social.png',
    alt: 'Community gathering at the lounge',
    caption: 'Where strangers become family',
  },
];

export default function Community() {
  const sectionRef = useRef(null);
  const imageRefs = useRef([]);
  const quoteRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title
      gsap.fromTo(
        `.${styles.sectionTitle}`,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'top 45%',
            scrub: 0.5,
          },
        }
      );

      // Image reveals with parallax
      imageRefs.current.forEach((img, i) => {
        if (!img) return;

        const direction = i % 2 === 0 ? -1 : 1;

        // Image container reveal
        gsap.fromTo(
          img,
          {
            x: direction * 80,
            opacity: 0,
            scale: 0.95,
          },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: img,
              start: 'top 85%',
              end: 'top 50%',
              scrub: 0.5,
            },
          }
        );

        // Parallax on inner image
        const innerImg = img.querySelector('img');
        if (innerImg) {
          gsap.fromTo(
            innerImg,
            { yPercent: -15 },
            {
              yPercent: 15,
              ease: 'none',
              scrollTrigger: {
                trigger: img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });

      // Quote reveal
      if (quoteRef.current) {
        gsap.fromTo(
          quoteRef.current,
          { y: 40, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: quoteRef.current,
              start: 'top 80%',
              end: 'top 55%',
              scrub: 0.5,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.community} id="community">
      <div className={styles.header}>
        <span className={styles.label}>Community First</span>
        <h2 className={styles.sectionTitle}>
          Built for the people<br />
          who show up.
        </h2>
      </div>

      <div className={styles.grid}>
        {/* Large image - full width */}
        <div
          ref={(el) => (imageRefs.current[0] = el)}
          className={`${styles.imageBlock} ${styles.imageLarge}`}
        >
          <div className={styles.imageWrapper}>
            <img src={images[0].src} alt={images[0].alt} />
          </div>
          <p className={styles.caption}>{images[0].caption}</p>
        </div>

        {/* Pull quote */}
        <div ref={quoteRef} className={styles.pullQuote}>
          <div className={styles.quoteMark}>"</div>
          <p>
            We didn't build a café or a court.
            <br />
            We built a <span className={styles.highlightBlue}>place</span> where{' '}
            <span className={styles.highlightYellow}>people</span> become a community.
          </p>
        </div>

        {/* Two images side by side */}
        <div className={styles.dualRow}>
          <div
            ref={(el) => (imageRefs.current[1] = el)}
            className={`${styles.imageBlock} ${styles.imageMedium}`}
          >
            <div className={styles.imageWrapper}>
              <img src={images[1].src} alt={images[1].alt} />
            </div>
            <p className={styles.caption}>{images[1].caption}</p>
          </div>

          <div
            ref={(el) => (imageRefs.current[2] = el)}
            className={`${styles.imageBlock} ${styles.imageMedium}`}
          >
            <div className={styles.imageWrapper}>
              <img src={images[2].src} alt={images[2].alt} />
            </div>
            <p className={styles.caption}>{images[2].caption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
