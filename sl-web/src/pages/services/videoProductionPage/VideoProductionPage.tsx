import React from "react";
import {useTranslation} from "react-i18next";
import musikvideosImg from "src/assets/images/musikvideos.avif";
import postproduktionImg from "src/assets/images/postproduktion.avif";
import socialMediaImg from "src/assets/images/socialMedia.avif";
import {SimpleServiceCard} from "src/components/simpleServiceCard/SimpleServiceCard";
import {
  FIFTH_SERVICE_CARD_HEIGHT,
  FIRST_SERVICE_CARD_HEIGHT,
} from "src/constantServices/serviceCardHeights";
import {PATHS} from "src/routes/routes";
import styles from "src/pages/services/videoProductionPage/VideoProductionPage.module.scss";

export function VideoProductionPage() {
  const {t: translate} = useTranslation("videoproduction");

  const cards = [
    {
      key: "card1",
      image: musikvideosImg,
      imageLeft: true,
      height: FIFTH_SERVICE_CARD_HEIGHT,
      description: (
        <>
          <p>
            {translate("card1.description1")}
          </p>
          <p>
            {translate("card1.description2")}
          </p>
          <ul>
            {(translate("card1.list", {returnObjects: true}) as string[]).map((item, i) => (
              <li key={i}>
                {item}
              </li>
            ))}
          </ul>
          <p>
            <strong>
              {translate("card1.closing")}
            </strong>
          </p>
        </>
      ),
    },
    {
      key: "card2",
      image: socialMediaImg,
      imageLeft: false,
      height: FIRST_SERVICE_CARD_HEIGHT,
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
      image: postproduktionImg,
      imageLeft: true,
      height: FIRST_SERVICE_CARD_HEIGHT,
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
    <div className={styles.container}>
      <div className={styles.breadcrumb}>
        {translate("breadcrumb.videoproduction")}
      </div>

      {cards.map(({key, image, imageLeft, height, description}) => (
        <SimpleServiceCard
          key={key}
          title={
            key === "card3"
              ? (
                <>
                  {translate("card3.titleLine1")}
                  <br />
                  {translate("card3.titleLine2")}
                </>
              )
              : (
                translate(`${key}.title`)
              )
          }
          alt={
            key === "card3"
              ? `${translate("card3.titleLine1")} ${translate("card3.titleLine2")}`
              : translate(`${key}.title`)
          }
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
