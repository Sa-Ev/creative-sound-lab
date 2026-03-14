import React from "react";
import {useTranslation} from "react-i18next";
import {useNavigate} from "react-router-dom";
import musikvideosImg from "src/assets/images/musikvideos.avif";
/// import postproduktionImg from "src/assets/images/postproduktion.avif";
import socialMediaImg from "src/assets/images/socialMedia.avif";
import ArrowLeft from "src/assets/svg/arrowLeft.svg";
import Separator from "src/assets/svg/Separator.svg";
import {SimpleServiceCard} from "src/components/simpleServiceCard/SimpleServiceCard";
import {PATHS} from "src/routes/routes";
import styles from "src/pages/services/videoProductionPage/VideoProductionPage.module.scss";

export function VideoProductionPage() {
  const {t: tService} = useTranslation("videoproduction");
  const navigate = useNavigate();
  const cards = [
    {
      key: "card1",
      image: musikvideosImg,
      imageLeft: true,
      /// height: FIFTH_SERVICE_CARD_HEIGHT,
      description: (
        <>
          <p>
            {tService("card1.description1")}
          </p>
          <p>
            {tService("card1.description2")}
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
      image: socialMediaImg,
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
    // {
    //   key: "card3",
    //   image: postproduktionImg,
    //   imageLeft: true,
    //   description: (
    //     <>
    //       <p>
    //         {tService("card3.description1")}
    //       </p>
    //       <p>
    //         {tService("card3.description2")}
    //       </p>
    //     </>
    //   ),
    // },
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
          {tService("breadcrumbs.videoproduction")}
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
          {tService("breadcrumbs.videoproduction")}
        </span>
      </nav>

      {cards.map(({key, image, imageLeft, description}) => (
        <SimpleServiceCard
          key={key}
          title={
            key === "card3"
              ? (
                <>
                  {tService("card3.titleLine1")}
                  <br />
                  {tService("card3.titleLine2")}
                </>
              )
              : (
                tService(`${key}.title`)
              )
          }
          alt={
            key === "card3"
              ? `${tService("card3.titleLine1")} ${tService("card3.titleLine2")}`
              : tService(`${key}.title`)
          }
          /// height,height={height}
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
