import React from "react";
import {useTranslation} from "react-i18next";
import artistBookingImg from "src/assets/images/artistBooking.avif";
import artistManagementImg from "src/assets/images/artistManagement.avif";
import projectAndEventProductionImg from "src/assets/images/projectAndEventProduction.avif";
import showProgramsImg from "src/assets/images/showPrograms.avif";
import {SimpleServiceCard} from "src/components/simpleServiceCard/SimpleServiceCard";
import {FIRST_SERVICE_CARD_HEIGHT} from "src/constantServices/serviceCardHeights";
import {PATHS} from "src/routes/routes";
import styles from "src/pages/services/bookingEventsPage/BookingEventsPage.module.scss";

export function BookingEventsPage() {
  const {t: translate} = useTranslation("bookingevents");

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
      <div className={styles.breadcrumb}>
        {translate("breadcrumb.home")}
        {" "}
        &gt;
        {" "}
        {translate("breadcrumb.services")}
        {" "}
        &gt;
        {" "}
        {translate("breadcrumb.bookingevents")}
      </div>

      {cards.map(({key, image, imageLeft}) => (
        <SimpleServiceCard
          key={key}
          title={translate(`${key}.title`)}
          alt={translate(`${key}.title`)}
          height={FIRST_SERVICE_CARD_HEIGHT}
          description={
            <>
              <p>
                {translate(`${key}.text1`)}
              </p>
              <p>
                <strong>
                  {translate(`${key}.whyTitle`)}
                </strong>
                <br />
                {translate(`${key}.whyText`)}
              </p>
            </>
          }
          image={image}
          imageLeft={imageLeft}
          buttonUrl={PATHS.contacts}
          buttonText={translate("buttonText")}
        />
      ))}
    </div>
  );
}
