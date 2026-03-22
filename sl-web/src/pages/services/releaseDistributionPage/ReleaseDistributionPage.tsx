import React from "react";
import {useTranslation} from "react-i18next";
import {useNavigate} from "react-router-dom";
import contentImg from "src/assets/images/service/content.avif";
import postEditImg from "src/assets/images/service/postEdit.avif";
import videosImg from "src/assets/images/service/Release_&_Distribution_2.avif";
import ArrowLeft from "src/assets/svg/arrowLeft.svg";
import Separator from "src/assets/svg/Separator.svg";
import {SimpleServiceCard} from "src/components/simpleServiceCard/SimpleServiceCard";
import {PATHS} from "src/routes/routes";
import styles from "src/pages/services/releaseDistributionPage/ReleaseDistributionPage.module.scss";

export function ReleaseDistributionPage() {
  const {t: tService} = useTranslation("releaseDistribution");
  const navigate = useNavigate();
  const cards = [
    {
      key: "card1",
      image: videosImg,
      imageLeft: true,
      description: (
        <>
          <p>
            {tService("card1.text1")}
          </p>
          <p>
            {tService("card1.text2")}
          </p>
          <ul>
            {(tService("card1.list", {returnObjects: true}) as string[]).map((item, i) => (
              <li key={i}>
                {item}
              </li>
            ))}
          </ul>
          <p>
            <strong>
              {tService("card1.closing")}
            </strong>
          </p>
        </>
      ),
    },
    {
      key: "card2",
      image: contentImg,
      imageLeft: false,
      description: (
        <>
          <p>
            {tService("card2.text1")}
          </p>
          <p>
            {tService("card2.text2")}
          </p>
          <ul>
            {(tService("card2.list", {returnObjects: true}) as string[]).map((item, i) => (
              <li key={i}>
                {item}
              </li>
            ))}
          </ul>
          <p>
            <strong>
              {tService("card2.closing")}
            </strong>
          </p>
        </>
      ),
    },
    {
      key: "card3",
      image: postEditImg,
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
            {(tService("card3.list", {returnObjects: true}) as string[]).map((item, i) => (
              <li key={i}>
                {item}
              </li>
            ))}
          </ul>
          <p>
            <strong>
              {tService("card3.closing")}
            </strong>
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
