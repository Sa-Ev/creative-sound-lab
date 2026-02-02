import React from "react";
import {useTranslation} from "react-i18next";
import {useNavigate} from "react-router-dom";
import mixMasteringImg from "src/assets/images/mixMastering.avif";
import musikproduktionImg from "src/assets/images/musikproduktion.avif";
import podcastImg from "src/assets/images/podcast.avif";
import ArrowLeft from "src/assets/svg/arrowLeft.svg";
import Separator from "src/assets/svg/Separator.svg";
import {SimpleServiceCard} from "src/components/simpleServiceCard/SimpleServiceCard";
import {FIRST_SERVICE_CARD_HEIGHT} from "src/constantServices/serviceCardHeights";
import {PATHS} from "src/routes/routes";
import styles from "src/pages/services/tonStudioPage/TonStudioPage.module.scss";

export function TonStudioPage() {
  const {t: translate} = useTranslation("tonstudio");
  const navigate = useNavigate();

  const cards = [
    {
      key: "card1",
      image: podcastImg,
      imageLeft: true,
      description: (
        <>
          <p>
            {translate("card1.description1")}
          </p>
          <p>
            {translate("card1.description2")}
          </p>
          <p>
            {translate("card1.description3")}
          </p>
        </>
      ),
    },
    {
      key: "card2",
      image: musikproduktionImg,
      imageLeft: false,
      description: (
        <>
          <p>
            {translate("card2.description1")}
          </p>
          <p>
            {translate("card2.description2")}
          </p>
        </>
      ),
    },
    {
      key: "card3",
      image: mixMasteringImg,
      imageLeft: true,
      description: (
        <>
          <p>
            {translate("card3.description1")}
          </p>
          <p>
            {translate("card3.description2")}
          </p>
        </>
      ),
    },
  ];

  return (
    <div
      className={styles.container}
      style={{"--back-icon": `url(${ArrowLeft})`} as React.CSSProperties}
    >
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
          {translate("breadcrumbs.tonstudio", {defaultValue: "Tonstudio"})}
        </span>
      </div>
      {/* ---------- BREADCRUMBS ---------- */}
      <nav className={styles.breadcrumbs}>

        <button
          onClick={() => navigate(PATHS.home)}
          className={`${styles.breadcrumbLink} ${styles.breadcrumbHome}`}
        >
          {translate("breadcrumbs.home", {defaultValue: "Startseite"})}
        </button>

        <span className={styles.breadcrumbSeparator}>
          <img
            src={Separator}
            alt=""
            className={styles.icon_separator}
          />
        </span>

        <button
          onClick={() => navigate(PATHS.services)}
          className={`${styles.breadcrumbLink} ${styles.breadcrumbBack}`}
        >
          <span className={styles.breadcrumbText}>
            {translate("breadcrumbs.services", {defaultValue: "Leistungen"})}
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
          {translate("breadcrumbs.tonstudio", {defaultValue: "Tonstudio"})}
        </span>
      </nav>

      {/* ---------- CARDS ---------- */}
      {cards.map(({key, image, imageLeft, description}) => (
        <SimpleServiceCard
          key={key}
          title={
            key === "card1"
              ? (
                <>
                  {translate("card1.titleLine1")}
                  <br />
                  {translate("card1.titleLine2")}
                </>
              )
              : translate(`${key}.title`)
          }
          alt={
            key === "card1"
              ? `${translate("card1.titleLine1")} ${translate("card1.titleLine2")}`
              : translate(`${key}.title`)
          }
          height={FIRST_SERVICE_CARD_HEIGHT}
          description={description}
          image={image}
          imageLeft={imageLeft}
          buttonUrl={PATHS.contacts}
          buttonText={translate("buttonText")}
        />
      ))}
    </div>
  );
}
