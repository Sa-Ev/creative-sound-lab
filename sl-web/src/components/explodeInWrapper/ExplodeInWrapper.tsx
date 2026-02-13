import React, {ReactNode, useEffect, useRef, useState} from "react";
import styles from "src/components/explodeInWrapper/ExplodeInWrapper.module.scss";

interface ExplodeInWrapperProps {
  children: ReactNode;
  delay?: number;
}

export function ExplodeInWrapper({children, delay = 0}: ExplodeInWrapperProps) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (hasAnimated) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setIsVisible(true);
          setHasAnimated(true);
          observer.unobserve(entry.target);
        }
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.1,
      },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [hasAnimated]);

  const inlineStyles = {animationDelay: `${delay}s`};

  return (
    <div
      ref={ref}
      className={`${styles.explodeInWrapper} ${isVisible ? styles.isVisible : styles.initialHidden}`}
      style={inlineStyles}
    >
      {children}
    </div>
  );
}
