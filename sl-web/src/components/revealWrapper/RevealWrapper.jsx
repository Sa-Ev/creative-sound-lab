import React, { useRef, useEffect, useState } from 'react';
import styles from 'src/components/revealWrapper/RevealWrapper.module.scss'; 
export function RevealWrapper({ children, direction = 'left' }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        
        if (entry.isIntersecting) {
          setIsVisible(true);
          
          observer.unobserve(entry.target);
        }
      },
      
      {
        root: null, 
        rootMargin: '0px',
        threshold: 0.1, 
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const animationClass = isVisible ? styles.isVisible : styles.initialHidden;

  return (
    <div
      ref={ref}
      className={`${styles.revealWrapper} ${styles[direction]} ${animationClass}`}
    >
      {children}
    </div>
  );
}