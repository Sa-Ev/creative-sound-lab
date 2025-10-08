import React from "react";
import heroImg from "src/assets/images/sl_hero.avif";
import styles from "src/pages/homepage/hero/Hero.module.scss";

export function Hero() {
  return (
    <section
      className={styles.hero}
      style={{backgroundImage: `url(${heroImg})`}}
    >
      <div className={styles.overlay}>
        <h1 className={styles.title}>
          TLSG
          {" "}
          <span>
            – hier werden deine musikalischen Träume Wirklichkeit.
          </span>
        </h1>
      </div>
    </section>
  );
}
