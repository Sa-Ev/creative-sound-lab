import React from "react";
import {Helmet} from "react-helmet-async"; // 1. Импорт Helmet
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

  // Переводы для SEO и подзаголовков
  const seoTitle = translate("seoTitle"); // 'SL Agency — Music, Video & Web Production'
  const seoDescription = translate("seoDescription"); // 'Официальный сайт SL Agency, предоставляющей услуги...'
  const servicesIntroTitle = translate("servicesIntroTitle"); // 'Изучите наши Music production services'
  const servicesIntroText = translate("servicesIntroText"); // Текст, который был 'undertitle1'
  const feedbackIntroTitle = translate("feedbackIntroTitle"); // 'Creative partners' или аналогичный
  const feedbackIntroText = translate("feedbackIntroText"); // Текст, который был 'undertitle4'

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

        <section className={styles.UnderTitle}>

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

        {/* Секция 2: Услуги */}
        <section className={styles.ServicesContainer}>
          <ExplodeInWrapper>
            <ServicesOnHome />
          </ExplodeInWrapper>
        </section>

        <section className={styles.UnderTitle}>

          <h2 className={styles.UnderTitlep1}>
            {feedbackIntroTitle}
          </h2>

          <p className={styles.UnderTitlep2}>
            {feedbackIntroText}
          </p>
        </section>

        <section className={styles.FeedbackContainer}>
          {" "}
          {/* Семантический тег <section> */}
          <RevealWrapper direction="left">
            <Feedback />
          </RevealWrapper>
        </section>

        <section className={styles.PartnerContainer}>
          {" "}
          {/* Семантический тег <section> */}
          <RevealWrapper direction="right">
            <Partner />
          </RevealWrapper>
        </section>
      </div>
    </>
  );
}
