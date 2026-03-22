import React from "react";
import {useTranslation} from "react-i18next";
import heroJpg from "src/assets/images/basket/HeroGuitar.jpeg";
import heroAvif from "src/assets/images/basket/HeroGuitar_0.avif";
import heroWebp from "src/assets/images/basket/HeroGuitar_0.webp";
import styles from "src/components/herohomepage/Hero.module.scss";

// Splits the last word off the title string so it can be italicised
// function TitleWithItalicLastWord({text}: { text: string }) {
//   const trimmed = text.trimEnd();
//   const lastSpace = trimmed.lastIndexOf(" ");
//   const Space = -1;
//   const PlusSpace = 1;
//   if (lastSpace === Space) {
//     return (
//       <>
//         {text}
//       </>
//     );
//   }
//   const before = trimmed.slice(0, lastSpace + PlusSpace);
//   const last = trimmed.slice(lastSpace + PlusSpace);

//   return (
//     <>
//       {before}
//       <em>
//         {last}
//       </em>
//     </>
//   );
// }

export function Hero() {
  const {t: translate} = useTranslation("home");

  return (
    <>
      {/* ── Hero image ── */}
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

      {/* ── Text section ── */}
      <div className={styles.textSection}>
        {/* <div className={styles.rule} /> */}

        <h1 className={styles.title}>
          {translate("hero.title1")}
          <br />
          {translate("hero.title2")}
        </h1>

        {/* <h1 className={styles.title}>
          <TitleWithItalicLastWord text={translate("hero.title")} />
        </h1> */}
        <div className={styles.dividerHome} />

        <div className={styles.bodyRow}>
          <p className={styles.undertitle}>
            {translate("hero.text1")}
          </p>
          <p className={styles.undertitle}>
            {translate("hero.text2")}
          </p>
        </div>
      </div>
    </>
  );
}
