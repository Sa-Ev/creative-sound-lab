import React from "react";
import backgroundLeft from "src/assets/images/AboutUs_BackgroundLeft.avif";
import backgroundRight from "src/assets/images/AboutUs_BackgroundRight.avif";
import styles from "src/components/aboutUsSectionOne/backgroundTextOverlay/BackgroundTextOverlay.module.scss";

interface BackgroundTextOverlayProps {
  className?: string;
}

export function BackgroundTextOverlay({className}: BackgroundTextOverlayProps) {
  return (
    <>
      <img
        className={`${styles.backgroundLeft} ${className || ""}`}
        src={backgroundLeft}
        alt="BackgroundText"
      />
      <img
        className={`${styles.backgroundRight} ${className || ""}`}
        src={backgroundRight}
        alt="BackgroundText"
      />
    </>
  );
}
