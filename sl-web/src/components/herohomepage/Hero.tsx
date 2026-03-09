import React from "react";
import {useTranslation} from "react-i18next";
import heroAvif from "src/assets/images/SG-hero.avif";
import heroJpg from "src/assets/images/SG-hero.jpg";
import heroWebp from "src/assets/images/SG-hero.webp";
import styles from "src/components/herohomepage/Hero.module.scss";

export function Hero() {
  const {t: translate} = useTranslation("home");

  return (
    <>
      <section className={styles.hero}>
        <picture className={styles.titleImagePicture}>
          <source
            srcSet={heroAvif}
            type="image/avif"
          />
          <source
            srcSet={heroWebp}
            type="image/webp"
          />
          <img
            src={heroJpg}
            alt={translate("hero.imageAlt")}
            loading="lazy"
            className={styles.titleImage}
          />
        </picture>
      </section>
      <h1 className={styles.title}>
        {translate("hero.title")}
      </h1>
    </>
  );
}
