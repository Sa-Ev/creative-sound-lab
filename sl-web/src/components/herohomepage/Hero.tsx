import React from "react";
import {useTranslation} from "react-i18next";
import heroImg from "src/assets/images/SG-hero.avif";
import styles from "src/components/herohomepage/Hero.module.scss";

export function Hero() {
  const {t} = useTranslation("home");

  return (
    <>
      <section className={styles.hero}>
        <img
          className={styles.image}
          src={heroImg}
          alt={t("hero.imageAlt")}
        />
      </section>
      <h1 className={styles.title}>
        {t("hero.title")}
      </h1>
    </>
  );
}
