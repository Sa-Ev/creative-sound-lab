import React from "react";
import {Helmet} from "react-helmet-async";
import {useTranslation} from "react-i18next";
import titleImageAvif from "src/assets/images/AboutUs_1.avif";
import titleImageJpg from "src/assets/images/AboutUs_1.jpg";
import titleImageWebp from "src/assets/images/AboutUs_1.webp";
import {AboutUsGallery} from "src/components/aboutUsGallery/AboutUsGallery";
import {AboutUsSectionOne} from "src/components/aboutUsSectionOne/AboutUsSectionOne";
import {AboutUsSectionTwo} from "src/components/aboutUsSectionTwo/AboutUsSectionTwo";
import {RevealWrapper} from "src/components/revealWrapper/RevealWrapper";
import styles from "src/pages/about/AboutPage.module.scss";

export function AboutPage() {
  const {t: translate} = useTranslation("about");

  const pageTitle = translate("title");
  const pageUnderTitle = translate("undertitle");
  const metaDescription = translate("meta_description");
  const imageAlt = translate("title_image_alt");

  return (
    <>
      <Helmet>
        <title>
          {pageTitle}
        </title>
        <meta
          name="description"
          content={metaDescription}
        />
      </Helmet>
      <div className={styles.aboutPageContainer}>
        <div className={styles.titleSection}>
          <div className={styles.titleImageContainer}>

            <picture className={styles.titleImagePicture}>
              <source
                srcSet={titleImageAvif}
                type="image/avif"
              />
              <source
                srcSet={titleImageWebp}
                type="image/webp"
              />
              <img
                src={titleImageJpg}
                alt={imageAlt}
                loading="lazy"
                className={styles.titleImage}
              />
            </picture>

            {/* <img
              src={titleImage}
              alt={imageAlt}
              className={styles.titleImage}
            /> */}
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
        <RevealWrapper direction="right">
          <AboutUsSectionOne />
        </RevealWrapper>
        <RevealWrapper direction="left">
          <AboutUsSectionTwo />
        </RevealWrapper>
        <RevealWrapper direction="right">
          <AboutUsGallery />
        </RevealWrapper>
      </div>
    </>
  );
}
