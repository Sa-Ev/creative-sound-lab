import React from "react";
import {Helmet} from "react-helmet-async";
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

  const seoTitle = translate("seoTitle");
  const seoDescription = translate("seoDescription");
  const servicesIntroTitle = translate("servicesIntroTitle");
  const servicesIntroText = translate("servicesIntroText");
  const feedbackIntroTitle = translate("feedbackIntroTitle");
  const feedbackIntroText = translate("feedbackIntroText");

  const underTitle1 = translate("undertitle1");
  const underTitle2 = translate("undertitle2");
  const underTitle3 = translate("undertitle3");
  const underTitle4 = translate("undertitle4");

  return (
    <>
      <Helmet>
        <title>
          {seoTitle}
        </title>
        <meta
          name="description"
          content={seoDescription}
        />
      </Helmet>

      <div className={styles.homePageContainer}>

        <main className={styles.heroSection}>
          <Hero />
        </main>

        <section className={styles.visuallyHidden}>

          <h2 className={styles.UnderTitlep1}>
            {servicesIntroTitle}
          </h2>

          <p className={styles.UnderTitlep2}>
            {servicesIntroText}
          </p>
          <a
            href="/services"
            className={styles.UnderTitleLink}
          >
            <p className={styles.UnderTitlep2}>
              {translate("servicesLinkText")}
            </p>
          </a>
        </section>

        <section className={styles.UnderTitle}>

          <h2 className={styles.UnderTitlep1}>
            {underTitle1}
          </h2>
          <a
            href="/services"
            className={styles.UnderTitleLink}
          >
            <p className={styles.UnderTitlep2}>
              {underTitle2}
            </p>
          </a>
        </section>

        <section className={styles.ServicesContainer}>
          <ExplodeInWrapper>
            <ServicesOnHome />
          </ExplodeInWrapper>
        </section>

        <section className={styles.visuallyHidden}>

          <h2 className={styles.UnderTitlep1}>
            {feedbackIntroTitle}
          </h2>

          <p className={styles.UnderTitlep2}>
            {feedbackIntroText}
          </p>
        </section>

        <section className={styles.UnderTitle}>

          <h2 className={styles.UnderTitlep1}>
            {underTitle3}
          </h2>
          <a
            href="/services"
            className={styles.UnderTitleLink}
          >
            <p className={styles.UnderTitlep2}>
              {underTitle4}
            </p>
          </a>
        </section>

        <section className={styles.FeedbackContainer}>
          {" "}

          {/* <RevealWrapper direction="left"> */}
          <ExplodeInWrapper>
            <Feedback />
          </ExplodeInWrapper>
          {/* </RevealWrapper> */}
        </section>

        <section className={styles.PartnerContainer}>
          {" "}
          <RevealWrapper direction="right">
            <Partner />
          </RevealWrapper>
        </section>
      </div>
    </>
  );
}

/// import {Hero} from "src/pages/homepage/hero/Hero";

// export function HomePage() {
//   return (
//     <div>
//       <Hero />
//     </div>
//   );
// }
