import React from "react";
import {Trans, useTranslation} from "react-i18next";
import titleImage from "src/assets/images/AboutUs_1.avif";
import section1Image from "src/assets/images/AboutUs_2.avif";
import styles from "src/pages/about/AboutPage.module.scss";

export function AboutPage() {
  const {t} = useTranslation();

  const pageTitle = t("AboutPage.title");
  const pageUnderTitle = t("AboutPage.undertitle");

  const Section1Headding1 = t("AboutPage.section1.headding1");
  const Section1Headding2 = t("AboutPage.section1.headding2");

  const Section2Headding = t("AboutPage.section2.headding");
  const Section2_part1 = t("AboutPage.section2.paragraph_part1");
  const Section2_part2 = t("AboutPage.section2.paragraph_part2");
  const Section2_part3 = t("AboutPage.section2.paragraph_part3");
  const Section2_part4 = t("AboutPage.section2.paragraph_part4");
  const Section2_part5 = t("AboutPage.section2.paragraph_part5");
  const Section2_text =
  Section2_part1 +
  "\n" +
  Section2_part2 +
  "\n" +
  Section2_part3 +
  "\n" +
  Section2_part4 +
  "\n" +
  Section2_part5;
  const titleGallery = t("AboutPage.section3.headding");
  const paragraphGallery = t("AboutPage.section3.paragraph");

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
          <h1 className= {styles.titleTexth1}>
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
      <div className={styles.Section1}>
        <div className={styles.Section1ImageContainer}>
          <img
            src={section1Image}
            alt="Section1_img"
            className={styles.Section1Image}
          />
        </div>
        <div className={styles.Section1Content}>
          <img
            className={styles.Section1BackgroundImage}
            src="src/assets/images/AboutUs_BackgroundText.avif"
            alt="BackgroundText"
          />
          <div className={styles.Section1TitleText}>
            <h1 className={styles.Section1TitleTexth1}>
              {Section1Headding1}
            </h1>
            <h2 className={styles.Section1TitleTexth2}>
              {Section1Headding2}
            </h2>
            <h3 className={styles.Section1TitleTexth3}>
              <Trans
                i18nKey="AboutPage.section1.underheadding"
                components={{bold: <strong />}}
              />
            </h3>
          </div>
          <div className={styles.section1Text}>
            <p>
              {" "}
              <Trans
                i18nKey="AboutPage.section1.paragraph_part1"
                components={{bold: <strong />}}
              />
              <Trans
                i18nKey="AboutPage.section1.paragraph_part2"
                components={{bold: <strong />}}
              />
              <Trans
                i18nKey="AboutPage.section1.paragraph_part3"
                components={{bold: <strong />}}
              />
              <Trans
                i18nKey="AboutPage.section1.paragraph_part4"
                components={{bold: <strong />}}
              />
              {" "}
            </p>
          </div>
        </div>
      </div>

      <div className={styles.Section2}>
        <div className={styles.Section2Content}>
          <img
            className={styles.Section2BackgroundImage}
            src="src/assets/images/AboutUs_BackgroundText.avif"
            alt="BackgroundText"
          />
          <h1 className={styles.Section2TitleTexth1}>
            {Section2Headding}
          </h1>
          <div className={styles.section2Text}>
            <p className={styles.section2P}>
              {Section2_text}
            </p>
          </div>
        </div>
        <div className={styles.Section2ImageContainer}>
          <img
            src="src/assets/images/AboutUs_3.avif"
            alt="Section2_img"
            className={styles.Section2Image}
          />
        </div>
      </div>
      <div className={styles.UnderTitle}>
        <p className={styles.UnderTitlep1}>
          {paragraphGallery}
        </p>
        <p className={styles.UnderTitlep2}>
          {titleGallery}
        </p>
      </div>
      <div className={styles.galleryContainer}>
        <div className={styles.grid1Item}>
          <img
            className={styles.grid1Image}
            src="src/assets/images/AboutUs_Galerie_1.avif"
            alt="Gallery_img1"
          />
        </div>
        <div className={styles.grid2Item}>
          <img
            className={styles.grid2Image1}
            src="src/assets/images/AboutUs_Galerie_2.avif"
            alt="Gallery_img2"
          />
          <img
            className={styles.grid2Image2}
            src="src/assets/images/AboutUs_Galerie_3.avif"
            alt="Gallery_img3"
          />
        </div>
        <div className={styles.grid3Item}>
          <img
            className={styles.grid3Image}
            src="src/assets/images/AboutUs_Galerie_4.avif"
            alt="Gallery_img4"
          />
        </div>
      </div>
    </div>

  );
}
