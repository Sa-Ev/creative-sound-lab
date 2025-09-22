import React from "react";
import {ServiceCard} from "src/components/ServiceCard/ServiceCard";
import styles from "src/pages/dienstleistungen/DienstleistungenPage.module.scss";

const services = [
  {
    title: "Booking",
    description: "Organisation von Konzerten und Veranstaltungen",
    link: "/dienstleistungen/bookingEvents",
  },
  {
    title: "Digital Web",
    description: "Entwicklung von Webseiten und digitalen Lösungen",
    link: "/dienstleistungen/digitalWeb",
  },
  {
    title: "Release Distribution",
    description: "Distribution von Releases auf Streaming-Plattformen",
    link: "/dienstleistungen/releaseDistribution",
  },
  {
    title: "Social Media",
    description: "Künstler- und Release-Promotion in sozialen Netzwerken",
    link: "/dienstleistungen/socialMedia",
  },
  {
    title: "Song Writing",
    description: "Songwriting und Unterstützung beim Komponieren",
    link: "/dienstleistungen/songWriting",
  },
  {
    title: "Ton Studio",
    description: "Aufnahme und Mixing in einem professionellen Studio",
    link: "/dienstleistungen/tonStudio",
  },
  {
    title: "Video Produktion",
    description: "Dreh und Schnitt von Musikvideos",
    link: "/dienstleistungen/videoProduktion",
  },
];

export function DienstleistungenPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        Unsere Dienstleistungen
      </h1>
      <div className={styles.grid}>
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            title={service.title}
            description={service.description}
            link={service.link}
          />
        ))}
      </div>
    </div>
  );
}
