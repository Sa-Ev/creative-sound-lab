import {ReactNode, useEffect, useRef, useState} from "react";
import styles from "src/components/revealWrapper/RevealWrapper.module.scss";

type Direction = "left" | "right" | "top" | "bottom";
const thresholdDefault = 0.1;
interface RevealWrapperProps {
  children: ReactNode;
  direction?: Direction;
  threshold?: number;
  rootMargin?: string;
}

const LIMIT = 0.1;
export function RevealWrapper({
  children,
  direction = "left",
  threshold = thresholdDefault,
  rootMargin = "0px",
}: RevealWrapperProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [hasAnimated, setHasAnimated] = useState<boolean>(false);

  useEffect(() => {
    if (hasAnimated || !ref.current) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setHasAnimated(true);
          observer.unobserve(entry.target);
        }
      },
      {
        root: null,
        rootMargin,
        threshold,
      },
    );

    observer.observe(ref.current);

    return () => {
      observer.disconnect();
    };
  }, [hasAnimated, threshold, rootMargin]);

  const animationClass = isVisible
    ? styles.isVisible
    : styles.initialHidden;

  const directionClass =
    styles[direction] ?? styles.left;

  return (
    <div
      ref={ref}
      className={`${styles.revealWrapper} ${directionClass} ${animationClass}`}
    >
      {children}
    </div>
  );
}
