import React from "react";
import {useTranslation} from "react-i18next";
import {useNavigate} from "react-router-dom";
import designImg from "src/assets/images/design.avif";
import mediaSupportImg from "src/assets/images/mediaSupport.avif";
import websitesImg from "src/assets/images/websites.avif";
import ArrowLeft from "src/assets/svg/arrowLeft.svg";
import Separator from "src/assets/svg/Separator.svg";
import {SimpleServiceCard} from "src/components/simpleServiceCard/SimpleServiceCard";
import {PATHS} from "src/routes/routes";
import styles from "src/pages/services/digitalWebPage/DigitalWebPage.module.scss";

export function DigitalWebPage() {
  const {t: tService} = useTranslation("digitalweb");
  const navigate = useNavigate();
  const cards = [
    {
      key: "card1",
      image: websitesImg,
      imageLeft: true,

      description: (
        <>
          <p>
            {tService("card1.text1")}
          </p>

          <p>
            {tService("card1.text2_before")}
            <strong>
              {tService("card1.text2_bold1")}
            </strong>
            {tService("card1.text2_middle")}
            <strong>
              {tService("card1.text2_bold2")}
            </strong>
            {tService("card1.text2_after")}
          </p>

          <p>
            {tService("card1.text3")}
          </p>
        </>
      ),
    },
    {
      key: "card2",
      image: designImg,
      imageLeft: false,
      description: (
        <>
          <p>
            {tService("card2.text1")}
          </p>
          <p>
            {tService("card2.text2")}
          </p>
        </>
      ),
    },
    {
      key: "card3",
      image: mediaSupportImg,
      imageLeft: true,
      description: (
        <>
          <p>
            {tService("card3.text1")}
          </p>
          <p>
            {tService("card3.text2")}
          </p>

          <ul>
            <li>
              {tService("card3.list.0")}
            </li>
            <li>
              {tService("card3.list.1")}
            </li>
          </ul>
        </>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      {/* ---------- MOBILE BACK ROW ---------- */}
      <div className={styles.mobileBackRow}>
        <button
          className={styles.mobileBackButton}
          onClick={() => navigate(PATHS.services)}
          aria-label="Back"
        >
          <img
            src={ArrowLeft}
            alt=""
            className={styles.mobileBackIcon}
          />
        </button>
        <span className={styles.mobileTitle}>
          {tService("breadcrumbs.releasedistribution")}
        </span>
      </div>
      {/* ---------- BREADCRUMBS ---------- */}
      <nav className={styles.breadcrumbs}>
        <button
          onClick={() => navigate("/")}
          className={`${styles.breadcrumbLink} ${styles.breadcrumbHome}`}
        >
          {tService("breadcrumbs.home")}
        </button>
        <span className={styles.breadcrumbSeparator}>
          <img
            src={Separator}
            alt=""
            className={styles.icon_separator}
          />
        </span>
        <button
          onClick={() => navigate("/services")}
          className={`${styles.breadcrumbLink} ${styles.breadcrumbBack}`}
        >
          <span className={styles.breadcrumbText}>
            {tService("breadcrumbs.services")}
          </span>
        </button>
        <span className={styles.breadcrumbSeparator}>
          <img
            src={Separator}
            alt=""
            className={styles.icon_separator}
          />
        </span>
        <span className={styles.breadcrumbCurrent}>
          {tService("breadcrumbs.releasedistribution")}
        </span>
      </nav>

      {cards.map(({key, image, imageLeft, description}) => (
        <SimpleServiceCard
          key={key}
          title={tService(`${key}.title`)}
          alt={tService(`${key}.title`)}
          description={description}
          image={image}
          imageLeft={imageLeft}
          buttonUrl={PATHS.contacts}
          buttonText={tService("buttonText")}
        />
      ))}
    </div>
  );
}
