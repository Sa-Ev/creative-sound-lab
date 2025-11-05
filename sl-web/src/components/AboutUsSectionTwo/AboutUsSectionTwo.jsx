import React from 'react';
import { useTranslation } from 'react-i18next';
import styles from './AboutUsSectionTwo.module.scss';

export function AboutUsSectionTwo() {
  const { t } = useTranslation("about");

  const Section2Headding = t("section2.headding");
  const Section2_part1 = t("section2.paragraph_part1");
  const Section2_part2 = t("section2.paragraph_part2");
  const Section2_part3 = t("section2.paragraph_part3");
  const Section2_part4 = t("section2.paragraph_part4");
  const Section2_part5 = t("section2.paragraph_part5");
  const Section2_text =
    Section2_part1 +
    "\n" +
    Section2_part2 +
    "\n" +
    Section2_part3 +
    "\n" +
    Section2_part4 +
    "\n" +
    Section2_part5;

  return (
    <div className={styles.Section2}>
      <div className={styles.Section2Content}>
        <img
          className={styles.Section2BackgroundImage}
          src="src/assets/images/AboutUs_BackgroundText.avif"
          alt="BackgroundText"
        />
        <h1 className={styles.Section2TitleTexth1}>
          {Section2Headding}
        </h1>
        <div className={styles.Section2Text}>
          <p className={styles.Section2P}>
            {Section2_text}
          </p>
        </div>
      </div>
      <div className={styles.Section2ImageContainer}>
        <img
          src="src/assets/images/AboutUs_3.avif"
          alt="Section2_img"
          className={styles.Section2Image}
        />
      </div>
    </div>
  );
}