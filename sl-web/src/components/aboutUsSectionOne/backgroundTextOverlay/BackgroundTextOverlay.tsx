import React from "react";
import backgroundText from "src/assets/images/AboutUs_BackgroundText.avif";
import styles from "src/components/aboutUsSectionOne/backgroundTextOverlay/BackgroundTextOverlay.module.scss";

interface BackgroundTextOverlayProps {
  className?: string;
}

export function BackgroundTextOverlay({className}: BackgroundTextOverlayProps) {
  return (
    <img
      className={`${styles.BackgroundImage} ${className || ""}`}
      src={backgroundText}
      alt="BackgroundText"
    />
  );
}
