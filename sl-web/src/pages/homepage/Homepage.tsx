import React from "react";
import {useTranslation} from "react-i18next";
import {ExplodeInWrapper} from "src/components/explodeInWrapper/ExplodeInWrapper";
import {Feedback} from "src/components/feedback/Feedback";
import {Hero} from "src/components/herohomepage/Hero";
import {Partner} from "src/components/partner/Partner";
import {RevealWrapper} from "src/components/revealWrapper/RevealWrapper";
import {ServicesOnHome} from "src/components/servicesOnHome/ServicesOnHome";
import styles from "src/pages/homepage/HomePage.module.scss";

export function HomePage() {

  const {t: translate} = useTranslation("home");

  const pageUnderTitle = translate("undertitle1");
  const pageUnderTitle2 = translate("undertitle2");
  const pageUnderTitle3 = translate("undertitle3");
  const pageUnderTitle4 = translate("undertitle4");

  return (
    <div className={styles.homePageContainer}>
      <div className={styles.heroSection}>
        <Hero />
      </div>
      <div className={styles.UnderTitle}>
        <p className={styles.UnderTitlep1}>
          {pageUnderTitle}
        </p>
        <a
          href="/services"
          className={styles.UnderTitleLink}
        >
          <p className={styles.UnderTitlep2}>
            {pageUnderTitle2}
          </p>
        </a>
      </div>
      <ExplodeInWrapper>
        <ServicesOnHome />
      </ExplodeInWrapper>
      <div className={styles.UnderTitle}>
        <p className={styles.UnderTitlep1}>
          {pageUnderTitle3}
        </p>

        <p className={styles.UnderTitlep2}>
          {pageUnderTitle4}
        </p>

      </div>
      <div className={styles.FeedbackContainer}>
        <RevealWrapper direction="left">
          <Feedback />
        </RevealWrapper>
      </div>
      <div className={styles.PartnerContainer}>
        <RevealWrapper direction="right">
          <Partner />
        </RevealWrapper>
      </div>
    </div>
  );
}
