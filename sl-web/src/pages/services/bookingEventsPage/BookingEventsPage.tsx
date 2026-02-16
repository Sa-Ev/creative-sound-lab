import React from "react";
import {useTranslation} from "react-i18next";
import {useNavigate} from "react-router-dom";
import artistBookingImg from "src/assets/images/artistBooking.avif";
import artistManagementImg from "src/assets/images/artistManagement.avif";
import projectAndEventProductionImg from "src/assets/images/projectAndEventProduction.avif";
import showProgramsImg from "src/assets/images/showPrograms.avif";
import ArrowLeft from "src/assets/svg/arrowLeft.svg";
import Separator from "src/assets/svg/Separator.svg";
import {SimpleServiceCard} from "src/components/simpleServiceCard/SimpleServiceCard";
import {PATHS} from "src/routes/routes";
import styles from "src/pages/services/bookingEventsPage/BookingEventsPage.module.scss";

export function BookingEventsPage() {
  const {t: tService} = useTranslation("bookingevents");
  const navigate = useNavigate();
  const cards = [
    {
      key: "card1",
      image: artistBookingImg,
      imageLeft: true,
    },
    {
      key: "card2",
      image: showProgramsImg,
      imageLeft: false,
    },
    {
      key: "card3",
      image: artistManagementImg,
      imageLeft: true,
    },
    {
      key: "card4",
      image: projectAndEventProductionImg,
      imageLeft: false,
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
          {tService("breadcrumbs.bookingevents")}
        </span>
      </div>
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
          {tService("breadcrumbs.bookingevents")}
        </span>
      </nav>

      {cards.map(({key, image, imageLeft}) => (
        <SimpleServiceCard
          key={key}
          title={tService(`${key}.title`)}
          alt={tService(`${key}.title`)}
          /// height={FIRST_SERVICE_CARD_HEIGHT}
          description={
            <>
              <p>
                {tService(`${key}.text1`)}
              </p>
              <p>
                <strong>
                  {tService(`${key}.whyTitle`)}
                </strong>
                <br />
                {tService(`${key}.whyText`)}
              </p>
            </>
          }
          image={image}
          imageLeft={imageLeft}
          buttonUrl={PATHS.contacts}
          buttonText={tService("buttonText")}
        />
      ))}
    </div>
  );
}
