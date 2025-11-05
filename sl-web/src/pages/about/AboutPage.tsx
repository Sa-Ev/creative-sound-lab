import React from "react";
import {useTranslation} from "react-i18next";
import titleImage from "src/assets/images/AboutUs_1.avif";
import {AboutUsGallery} from "src/components/AboutUsGallery/AboutUsGallery";
// Импорт новых компонентов с префиксом AboutUs
import {AboutUsSectionOne} from "src/components/AboutUsSectionOne/AboutUsSectionOne";
import {AboutUsSectionTwo} from "src/components/AboutUsSectionTwo/AboutUsSectionTwo";
import styles from "src/pages/About/AboutPage.module.scss";

export function AboutPage() {
  const {t} = useTranslation("about");

  const pageTitle = t("title");
  const pageUnderTitle = t("undertitle");

  return (
    <div className={styles.aboutPageContainer}>
      {/* Секция Title */}
      <div className={styles.titleSection}>
        <div className={styles.titleImageContainer}>
          <img
            src={titleImage}
            alt="Title_img"
            className={styles.titleImage}
          />
        </div>
        <div className={styles.titleText}>
          <h1 className={styles.titleTexth1}>
            {pageTitle}
          </h1>
        </div>
      </div>

      <div className={styles.UnderTitle}>
        <p className={styles.UnderTitlep1}>
          {pageUnderTitle}
        </p>
        <p className={styles.UnderTitlep2}>
          {pageTitle}
        </p>
      </div>

      <AboutUsSectionOne />

      <AboutUsSectionTwo />

      <AboutUsGallery />
    </div>
  );
}
