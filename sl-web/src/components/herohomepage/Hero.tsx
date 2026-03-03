import React from "react";
import {useTranslation} from "react-i18next";
import heroImg from "src/assets/images/png/homeHero.jpg";
import styles from "src/components/herohomepage/Hero.module.scss";

export function Hero() {
  const {t: translate} = useTranslation("home");

  return (
    <>
      <section className={styles.hero}>
        <img
          className={styles.image}
          src={heroImg}
          alt={translate("hero.imageAlt")}
        />
      </section>
      <h1 className={styles.title}>
        {translate("hero.title")}
      </h1>
    </>
  );
}
