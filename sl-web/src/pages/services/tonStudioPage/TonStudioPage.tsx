import React from "react";
import {useTranslation} from "react-i18next";
import {useNavigate} from "react-router-dom";
import mixMasteringImg from "src/assets/images/mixMastering.avif";
import musikproduktionImg from "src/assets/images/musikproduktion.avif";
import podcastImg from "src/assets/images/podcast.avif";
import ArrowLeft from "src/assets/svg/arrowLeft.svg";
import Separator from "src/assets/svg/Separator.svg";
import {SimpleServiceCard} from "src/components/simpleServiceCard/SimpleServiceCard";
import {PATHS} from "src/routes/routes";
import styles from "src/pages/services/tonStudioPage/TonStudioPage.module.scss";

export function TonStudioPage() {
  const {t: tService} = useTranslation("tonstudio");
  const navigate = useNavigate();
  const cards = [
    {
      key: "card1",
      image: podcastImg,
      imageLeft: true,
      description: (
        <>
          <p>
            {tService("card1.description1")}
          </p>
          <p>
            {tService("card1.description2")}
          </p>
          <p>
            {tService("card1.description3")}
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
            {tService("card2.description1")}
          </p>
          <p>
            {tService("card2.description2")}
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
            {tService("card3.description1")}
          </p>
          <p>
            {tService("card3.description2")}
          </p>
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
          {tService("breadcrumbs.tonstudio")}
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
          {tService("breadcrumbs.tonstudio")}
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
                  {tService("card1.title")}
                  {/* {tService("card1.titleLine2")} */}
                </>
              )
              : tService(`${key}.title`)
          }
          alt={
            key === "card1"
              ? `${tService("card1.titleLine1")} ${tService("card1.titleLine2")}`
              : tService(`${key}.title`)
          }
          /// height={FIRST_SERVICE_CARD_HEIGHT}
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
