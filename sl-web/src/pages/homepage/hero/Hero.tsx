import React from "react";
import {useTranslation} from "react-i18next";
import heroImg from "src/assets/images/SG-hero.avif";
import styles from "src/pages/homepage/hero/Hero.module.scss";

export function Hero() {
  const {t} = useTranslation("home");

  return (
    <>
      <section className={styles.hero}>
        <img
          className={styles.image}
          src={heroImg}
          alt="Recording Studio"
        />
      </section>
      <h1 className={styles.title}>
        {t("hero.title")}
      </h1>
    </>
  );
}
