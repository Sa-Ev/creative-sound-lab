import React from "react";
import {ServiceCard} from "src/components/serviceCard/ServiceCard";
import styles from "src/pages/services/ServicesPage.module.scss";

const services = [
  {
    title: "Booking",
    description: "Organisation von Konzerten und Veranstaltungen",
    link: "",
  },
  {
    title: "Digital Web",
    description: "Entwicklung von Webseiten und digitalen Lösungen",
    link: "",
  },
  {
    title: "Release Distribution",
    description: "Distribution von Releases auf Streaming-Plattformen",
    link: "",
  },
  {
    title: "Social Media",
    description: "Künstler- und Release-Promotion in sozialen Netzwerken",
    link: "",
  },
  {
    title: "Song Writing",
    description: "Songwriting und Unterstützung beim Komponieren",
    link: "",
  },
  {
    title: "Ton Studio",
    description: "Aufnahme und Mixing in einem professionellen Studio",
    link: "",
  },
  {
    title: "Video Produktion",
    description: "Dreh und Schnitt von Musikvideos",
    link: "",
  },
];

export function ServicesPage() {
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
