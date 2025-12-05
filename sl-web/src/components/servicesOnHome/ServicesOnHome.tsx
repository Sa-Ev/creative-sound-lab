import React from "react";
import {useTranslation} from "react-i18next";
import styles from "src/components/servicesOnHome/ServicesOnHome.module.scss";

const services = [
  {
    key: "Leistungen1_caption",
    link: "/services/ton-studio",
    imageSrc: "src/assets/images/Tonnstudio.avif",
  },
  {
    key: "Leistungen2_caption",
    link: "/services/video-production",
    imageSrc: "src/assets/images/Videoproduction.avif",
  },
  {
    key: "Leistungen3_caption",
    link: "/services/digital-web",
    imageSrc: "src/assets/images/digitalweb.avif",
  },
  {
    key: "Leistungen4_caption",
    link: "/services/song-writing",
    imageSrc: "src/assets/images/Songwritting.avif",
  },
  {
    key: "Leistungen5_caption",
    link: "/services/booking-events",
    imageSrc: "src/assets/images/Bookingevents.avif",
  },
  {
    key: "Leistungen6_caption",
    link: "/services/release-distribution",
    imageSrc: "src/assets/images/Releasedistribution.avif",
  },
];

export function ServicesOnHome() {

  const {t: translate} = useTranslation("home");

  return (
    <div className={styles.servicesContainer}>
      <div className={styles.grid}>
        {services.map((service) => (
          <a
            key={service.key}
            href={service.link}
            className={styles.cardLink}

          >
            <div className={styles.imageWrapper}>

              <img
                src={service.imageSrc}
                alt={translate(`${service.key}`)}
                className={styles.image}
              />
              <div className={styles.caption}>
                {translate(`${service.key}`)}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
