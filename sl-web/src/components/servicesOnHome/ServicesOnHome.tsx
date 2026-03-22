import React from "react";
import {useTranslation} from "react-i18next";
import Bookingevents from "src/assets/images/home/BuchungEvents_s.png";
import Digitalweb from "src/assets/images/home/DigitalWeb_s.png";
import Videoproduction from "src/assets/images/home/PhotoVideo_s.jpeg";
import Releasedistribution from "src/assets/images/home/Releasedistribution.avif";
import Songwritting from "src/assets/images/home/Songwritting_s.png";
import Tonnstudio from "src/assets/images/home/Tonstudio_s.png";
import {ExplodeInWrapper} from "src/components/explodeInWrapper/ExplodeInWrapper";
import styles from "src/components/servicesOnHome/ServicesOnHome.module.scss";

const services = [
  {
    key: "Leistungen1_caption",
    link: "/services/ton-studio",
    imageSrc: Tonnstudio,
  },
  {
    key: "Leistungen2_caption",
    link: "/services/video-production",
    imageSrc: Videoproduction,
  },
  {
    key: "Leistungen3_caption",
    link: "/services/digital-web",
    imageSrc: Digitalweb,
  },
  {
    key: "Leistungen4_caption",
    link: "/services/song-writing",
    imageSrc: Songwritting,
  },
  {
    key: "Leistungen5_caption",
    link: "/services/booking-events",
    imageSrc: Bookingevents,
  },
  {
    key: "Leistungen6_caption",
    link: "/services/release-distribution",
    imageSrc: Releasedistribution,
  },
];

export function ServicesOnHome() {
  const {t: translate} = useTranslation("home");

  return (
    <div className={styles.servicesContainer}>
      <div className={styles.grid}>
        {services.map((service) => (
          <ExplodeInWrapper key={service.key}>
            <a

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
          </ExplodeInWrapper>
        ))}
      </div>
    </div>
  );
}
