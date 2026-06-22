'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './EnergyTransition.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function EnergyTransition() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrame;
    let progress = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    // Particle system
    const particles = [];
    const particleCount = 80;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 1.5,
        speedY: (Math.random() - 0.5) * 1.5,
        opacity: Math.random() * 0.6 + 0.2,
      });
    }

    const blueColor = { r: 0, g: 163, b: 255 };
    const yellowColor = { r: 255, g: 214, b: 0 };

    const lerp = (a, b, t) => a + (b - a) * t;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Interpolated color
      const r = Math.round(lerp(blueColor.r, yellowColor.r, progress));
      const g = Math.round(lerp(blueColor.g, yellowColor.g, progress));
      const b = Math.round(lerp(blueColor.b, yellowColor.b, progress));

      // Center glow
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width * 0.5
      );

      gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.15)`);
      gradient.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, 0.05)`);
      gradient.addColorStop(1, 'rgba(10, 10, 10, 0)');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Energy wave lines
      const waveCount = 5;
      for (let w = 0; w < waveCount; w++) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${0.1 + w * 0.03})`;
        ctx.lineWidth = 1;

        for (let x = 0; x <= canvas.width; x += 4) {
          const normalX = x / canvas.width;
          const waveOffset = w * 40;
          const amplitude = 60 + w * 20;
          const frequency = 0.003 + progress * 0.002;

          const y =
            canvas.height / 2 +
            Math.sin(normalX * Math.PI * 4 + progress * Math.PI * 2 + waveOffset) *
              amplitude *
              Math.sin(normalX * Math.PI);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      // Particles
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.opacity * (0.3 + progress * 0.3)})`;
        ctx.fill();

        // Glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.opacity * 0.08})`;
        ctx.fill();
      });

      animationFrame = requestAnimationFrame(draw);
    };

    draw();

    // GSAP ScrollTrigger to control progress
    const gsapCtx = gsap.context(() => {
      gsap.to(
        {},
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            pin: true,
            scrub: 1,
            onUpdate: (self) => {
              progress = self.progress;
            },
          },
        }
      );

      // Text animations
      gsap.fromTo(
        `.${styles.textBlue}`,
        { opacity: 1, scale: 1 },
        {
          opacity: 0,
          scale: 0.9,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '40% top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        `.${styles.textYellow}`,
        { opacity: 0, scale: 1.1 },
        {
          opacity: 1,
          scale: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: '40% top',
            end: '80% top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        `.${styles.textUnity}`,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: '70% top',
            end: '95% top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrame);
      gsapCtx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.energyTransition} id="energy-transition">
      <canvas ref={canvasRef} className={styles.canvas} />

      <div className={styles.overlay}>
        <div className={`${styles.floatingText} ${styles.textBlue}`}>
          <span className={styles.brand}>CEMNT</span>
          <span className={styles.energy}>Energy</span>
        </div>

        <div className={`${styles.floatingText} ${styles.textYellow}`}>
          <span className={styles.brand}>SCORCH</span>
          <span className={styles.energy}>Energy</span>
        </div>

        <div className={`${styles.floatingText} ${styles.textUnity}`}>
          <span className={styles.unityText}>One Force</span>
        </div>
      </div>
    </section>
  );
}
