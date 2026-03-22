import React from "react";
import {useTranslation} from "react-i18next";
import videoproduktionImg from "src/assets/images/about/AboutUs_Galerie_4.avif";
import releaseDistributionImg from "src/assets/images/home/Releasedistribution.avif";
import buchungEventsImg from "src/assets/images/service/Bookingevents_m.png";
import digitalWebImg from "src/assets/images/service/DigitalWeb_m.png";
import leistungenImg from "src/assets/images/service/leistungen.avif";
import songwritingImg from "src/assets/images/service/Songwritting_m.png";
import tonstudioImg from "src/assets/images/service/Tonstudio_m.avif";
import {ServiceCard} from "src/components/serviceCard/ServiceCard";
import {PATHS} from "src/routes/routes";
import styles from "src/pages/services/servicesPage/ServicesPage.module.scss";

export function ServicesPage() {
  const {t: translate} = useTranslation("services");

  const servicesData = [
    {key: "tonstudio", image: tonstudioImg, imageLeft: true},
    {key: "videoproduktion", image: videoproduktionImg, imageLeft: false},
    {key: "digitalWeb", image: digitalWebImg, imageLeft: true},
    {key: "songwriting", image: songwritingImg, imageLeft: false},
    {key: "buchungEvents", image: buchungEventsImg, imageLeft: true},
    {key: "releaseDistribution", image: releaseDistributionImg, imageLeft: false},
  ];

  return (
    <main className={styles.servicesPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <img
          src={leistungenImg}
          alt={translate("heroTitle")}
          className={styles.heroImage}
        />
        <div className={styles.heroText}>
          <h1>
            {translate("heroTitle")}
          </h1>
        </div>
      </section>

      {/* Header Section */}
      <section className={styles.header}>
        {/* <p className={styles.subtitle}>
          {translate("subtitle")}
        </p> */}
        <h2 className={styles.title}>
          {translate("title")}
        </h2>
      </section>

      {/* Service Cards */}
      <section className={styles.cards}>
        {servicesData.map(({key, image, imageLeft}) => {
          const urlForButton = (() => {
            switch (key) {
              case "tonstudio":
                return PATHS.servicesTonStudio;
              case "videoproduktion":
                return PATHS.servicesVideoProduction;
              case "digitalWeb":
                return PATHS.servicesDigitalWeb;
              case "songwriting":
                return PATHS.servicesSongWriting;
              case "buchungEvents":
                return PATHS.servicesBookingEvents;
              case "releaseDistribution":
                return PATHS.servicesReleaseDistribution;
              default:
                return PATHS.services;
            }
          })();

          const rawLinks =
            (translate(`services.${key}.links`, {returnObjects: true}) as
              | string[]
              | { label: string; url: string }[]) || [];

          const processedLinks = rawLinks.map((item) => {
            const label = typeof item === "string" ? item : item.label;
            const url = (() => {
              switch (key) {
                case "tonstudio":
                  return PATHS.servicesTonStudio;
                case "videoproduktion":
                  return PATHS.servicesVideoProduction;
                case "digitalWeb":
                  return PATHS.servicesDigitalWeb;
                case "songwriting":
                  return PATHS.servicesSongWriting;
                case "buchungEvents":
                  return PATHS.servicesBookingEvents;
                case "releaseDistribution":
                  return PATHS.servicesReleaseDistribution;
                default:
                  return PATHS.services;
              }
            })();

            return {label, url};
          });

          return (
            <ServiceCard
              key={key}
              title={translate(`services.${key}.title`)}
              description={translate(`services.${key}.description`)}
              links={processedLinks}
              image={image}
              imageLeft={imageLeft}
              buttonUrl={urlForButton}
            />
          );
        })}
      </section>
    </main>
  );
}
