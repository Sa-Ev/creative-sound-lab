import React from "react";
import {useTranslation} from "react-i18next";
import heroAvif from "src/assets/images/HeroGuitar.avif";
import heroJpg from "src/assets/images/HeroGuitar.jpeg";
import heroWebp from "src/assets/images/HeroGuitar.webp";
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

/// import React from "react";
// import {useTranslation} from "react-i18next";
// import heroAvif from "src/assets/images/HeroGuitar.avif";
// import heroJpg from "src/assets/images/HeroGuitar.jpeg";
// import heroWebp from "src/assets/images/HeroGuitar.webp";
// import styles from "src/components/herohomepage/Hero.module.scss";

// export function Hero() {
//   const {t: translate} = useTranslation("home");

//   return (
//     <>
//       <section className={styles.hero}>
//         <picture className={styles.titleImagePicture}>
//           <source
//             srcSet={heroAvif}
//             type="image/avif"
//           />
//           <source
//             srcSet={heroWebp}
//             type="image/webp"
//           />
//           <img
//             src={heroJpg}
//             alt={translate("hero.imageAlt")}
//             loading="lazy"
//             className={styles.titleImage}
//           />
//         </picture>
//       </section>
//       <h1 className={styles.title}>
//         {translate("hero.title")}
//       </h1>
//       <h2 className={styles.undertitle}>
//         {translate("hero.text1")}
//       </h2>
//       <h2 className={styles.undertitle}>
//         {translate("hero.text2")}
//       </h2>
//     </>
//   );
// }
