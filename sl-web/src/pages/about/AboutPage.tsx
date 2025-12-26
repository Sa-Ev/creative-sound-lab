import React from "react";
import {useTranslation} from "react-i18next";
import titleImage from "src/assets/images/AboutUs_1.avif";
import {AboutUsGallery} from "src/components/aboutUsGallery/AboutUsGallery";
import {AboutUsSectionOne} from "src/components/aboutUsSectionOne/AboutUsSectionOne";
import {AboutUsSectionTwo} from "src/components/aboutUsSectionTwo/AboutUsSectionTwo";
import styles from "src/pages/about/AboutPage.module.scss";

export function AboutPage() {
  const {t: translate} = useTranslation("about");

  const pageTitle = translate("title");
  const pageUnderTitle = translate("undertitle");

  return (
    <div className={styles.aboutPageContainer}>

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
