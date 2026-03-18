import React, {useEffect, useState} from "react";
import {Helmet} from "react-helmet-async";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import {Feedback} from "src/components/feedback/Feedback";
import {Hero} from "src/components/herohomepage/Hero";
import {Highlights} from "src/components/highlights/HighLights";
import {Partner} from "src/components/partner/Partner";
import {Preloader} from "src/components/preloader/Preloader";
import {RevealWrapper} from "src/components/revealWrapper/RevealWrapper";
import {ServicesOnHome} from "src/components/servicesOnHome/ServicesOnHome";
import styles from "src/pages/homepage/HomePage.module.scss";

export function HomePage() {
  const [isLoading, setIsLoading] = useState(true);
  const {t} = useTranslation("home");

  const PRELOADER_TIME = 800;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, PRELOADER_TIME);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Preloader />;
  }

  return (
    <>
      <Helmet>
        <title>
          {t("seoTitle")}
        </title>
        <meta
          name="description"
          content={t("seoDescription")}
        />
      </Helmet>

      <div className={styles.homePageContainer}>
        <main className={styles.heroSection}>
          <Hero />
        </main>

        <Highlights />

        <section className={styles.UnderTitle}>
          <p className={styles.UnderTitlep2}>
            {t("undertitle4")}
          </p>
        </section>

        <div className={styles.dividerHome} />

        <section className={styles.FeedbackContainer}>
          <Feedback />
        </section>

        <section className={styles.UnderTitle}>
          <h2 className={styles.UnderTitleTitle}>
            <Link
              to="/services"
              className={styles.UnderTitleLink}
            >
              {t("undertitle2")}
            </Link>
          </h2>
        </section>

        <section className={styles.ServicesContainer}>
          <ServicesOnHome />
        </section>

        <section className={styles.PartnerContainer}>
          <RevealWrapper direction="right">
            <Partner />
          </RevealWrapper>
        </section>
      </div>
    </>
  );
}
