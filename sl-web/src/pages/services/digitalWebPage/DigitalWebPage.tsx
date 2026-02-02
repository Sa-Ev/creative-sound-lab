import React from "react";
import {useTranslation} from "react-i18next";
import designImg from "src/assets/images/design.avif";
import mediaSupportImg from "src/assets/images/mediaSupport.avif";
import websitesImg from "src/assets/images/websites.avif";
import {SimpleServiceCard} from "src/components/simpleServiceCard/SimpleServiceCard";
import {
  FIRST_SERVICE_CARD_HEIGHT,
  THIRD_SERVICE_CARD_HEIGHT,
} from "src/constantServices/serviceCardHeights";
import {PATHS} from "src/routes/routes";
import styles from "src/pages/services/digitalWebPage/DigitalWebPage.module.scss";

export function DigitalWebPage() {
  const {t: translate} = useTranslation("digitalweb");

  const cards = [
    {
      key: "card1",
      image: websitesImg,
      imageLeft: true,
      height: FIRST_SERVICE_CARD_HEIGHT,
      description: (
        <>
          <p>
            {translate("card1.text1")}
          </p>

          <p>
            {translate("card1.text2_before")}
            <strong>
              {translate("card1.text2_bold1")}
            </strong>
            {translate("card1.text2_middle")}
            <strong>
              {translate("card1.text2_bold2")}
            </strong>
            {translate("card1.text2_after")}
          </p>

          <p>
            {translate("card1.text3")}
          </p>
        </>
      ),
    },
    {
      key: "card2",
      image: designImg,
      imageLeft: false,
      height: FIRST_SERVICE_CARD_HEIGHT,
      description: (
        <>
          <p>
            {translate("card2.text1")}
          </p>
          <p>
            {translate("card2.text2")}
          </p>
        </>
      ),
    },
    {
      key: "card3",
      image: mediaSupportImg,
      imageLeft: true,
      height: THIRD_SERVICE_CARD_HEIGHT,
      description: (
        <>
          <p>
            {translate("card3.text1")}
          </p>
          <p>
            {translate("card3.text2")}
          </p>

          <ul>
            <li>
              {translate("card3.list.0")}
            </li>
            <li>
              {translate("card3.list.1")}
            </li>
          </ul>
        </>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.breadcrumb}>
        {translate("breadcrumb.home")}
        {" "}
        {" "}
        {" "}
        &gt;
        {" "}
        {" "}
        {" "}
        {translate("breadcrumb.services")}
        {" "}
        {" "}
        {" "}
        &gt;
        {" "}
        {" "}
        {" "}
        {translate("breadcrumb.digitalweb")}
        {" "}
      </div>

      {cards.map(({key, image, imageLeft, height, description}) => (
        <SimpleServiceCard
          key={key}
          title={translate(`${key}.title`)}
          alt={translate(`${key}.title`)}
          height={height}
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
