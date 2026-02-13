import React from "react";
import {useNavigate} from "react-router-dom";
import styles from "src/components/simpleServiceCard/SimpleServiceCard.module.scss";

interface SimpleServiceCardProps {
  title: React.ReactNode;
  alt: string;
  description: React.ReactNode;
  image: string;
  imageLeft?: boolean;
  subtitle?: string;
  height?: number;
  buttonUrl?: string;
  buttonText?: string;
}

export function SimpleServiceCard({
  title,
  alt,
  subtitle,
  description,
  image,
  imageLeft = true,
  height,
  buttonUrl,
  buttonText,
}: SimpleServiceCardProps) {
  const navigate = useNavigate();

  return (
    <div
      className={`${styles.card} ${!imageLeft ? styles.reverse : ""}`}
      style={height ? {minHeight: `${height}px`} : undefined}
    >
      <div className={styles.imageWrapper}>
        <img
          src={image}
          alt={alt}
          className={styles.image}
        />
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>
          {title}
        </h3>

        {subtitle &&
          <h4 className={styles.subtitle}>
            {subtitle}
          </h4>
        }

        <div className={styles.description}>
          {description}
        </div>
        {buttonUrl && (
          <button
            className={styles.button}
            onClick={() => navigate(buttonUrl)}
          >
            {buttonText}
          </button>
        )}
      </div>
    </div>
  );
}

