'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Preloader.module.css';

export default function Preloader({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            if (onComplete) onComplete();
          }, 400);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={styles.preloader}
          exit={{
            clipPath: 'inset(0 0 100% 0)',
            transition: { duration: 0.8, ease: [0.65, 0, 0.35, 1] },
          }}
        >
          <div className={styles.content}>
            <div className={styles.brand}>
              <span className={styles.cemnt}>CEMNT</span>
              <span className={styles.x}>×</span>
              <span className={styles.scorch}>SCORCH</span>
            </div>

            <div className={styles.progressBar}>
              <motion.div
                className={styles.progressFill}
                animate={{ width: `${count}%` }}
                transition={{ duration: 0.1, ease: 'linear' }}
              />
            </div>

            <div className={styles.counter}>{count}</div>
          </div>

          <div className={styles.cornerTL} />
          <div className={styles.cornerBR} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
