import React from "react";
import {useTranslation} from "react-i18next";
import section1Image from "src/assets/images/AboutUs_2.avif";
import {BackgroundTextOverlay} from "src/components/aboutUsSectionOne/backgroundTextOverlay/BackgroundTextOverlay";
import styles from "src/components/aboutUsSectionOne/AboutUsSectionOne.module.scss";

export function AboutUsSectionOne() {
  const {t: translate} = useTranslation("about");

  const Section1Headding1 = translate("section1.headding1");
  const Section1Headding2 = translate("section1.headding2");

  return (
    <div className={styles.Section1}>
      <div className={styles.Section1ImageContainer}>
        <img
          src={section1Image}
          alt="Section1_img"
          className={styles.Section1Image}
        />
      </div>
      <div className={styles.Section1Content}>
        <BackgroundTextOverlay className={styles.Section1BackgroundImage} />
        <div className={styles.Section1TitleText} />
        <div className={styles.Section1TitleText}>
          <div className={styles.Section1TitleTexth1}>

            {Section1Headding1}

          </div>
          <div className={styles.Section1TitleTexth2}>

            {Section1Headding2}

          </div>
          <div className={styles.Section1TitleTexth3}>

            <strong>
              {translate("section1.underheadding_bold")}
              &nbsp;
            </strong>
            {translate("section1.underheadding_part1")}
            &nbsp;&nbsp;
            <strong className={styles.divider}>
              {translate("section1.underheadding_bold")}
              &nbsp;
            </strong>
            {translate("section1.underheadding_part2")}
            &nbsp;&nbsp;
            <strong className={styles.divider}>
              {translate("section1.underheadding_bold")}
              &nbsp;
            </strong>
            {translate("section1.underheadding_part3")}
            &nbsp;&nbsp;

          </div>
        </div>
        <div className={styles.Section1Text}>
          <p>
            {translate("section1.paragraph_part1")}
            <strong>
              {translate("section1.paragraph_part2")}
            </strong>
            {translate("section1.paragraph_part3")}
            <strong>
              {translate("section1.paragraph_part4")}
            </strong>
            {translate("section1.paragraph_part5")}
            <strong>
              {translate("section1.paragraph_part6")}
            </strong>
            {translate("section1.paragraph_part7")}
          </p>
        </div>
        {/* <img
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
            <strong>
              {" "}
              {translate("section1.underheadding_bold")}
            </strong>
            {translate("section1.underheadding_part1")}
            <strong className={styles.divider}>
              {" "}
              {translate("section1.underheadding_bold")}
            </strong>
            {translate("section1.underheadding_part2")}
            <strong className={styles.divider}>
              {" "}
              {translate("section1.underheadding_bold")}
            </strong>
            {translate("section1.underheadding_part3")}
          </h3>
        </div>
        <div className={styles.Section1Text}>
          <p>
            {translate("section1.paragraph_part1")}
            <strong>
              {translate("section1.paragraph_part2")}
            </strong>
            {translate("section1.paragraph_part3")}
            <strong>
              {translate("section1.paragraph_part4")}
            </strong>
            {translate("section1.paragraph_part5")}
            <strong>
              {translate("section1.paragraph_part6")}
            </strong>
            {translate("section1.paragraph_part7")}
          </p>
        </div> */}
      </div>
    </div>
  );
}
