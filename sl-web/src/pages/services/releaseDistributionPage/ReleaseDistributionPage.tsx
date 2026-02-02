import React from "react";
import {useTranslation} from "react-i18next";
import videosImg from "src/assets/images/AboutUs_Galerie_4.avif";
import contentImg from "src/assets/images/content.avif";
import postEditImg from "src/assets/images/postEdit.avif";
import {SimpleServiceCard} from "src/components/simpleServiceCard/SimpleServiceCard";
import {
  SECOND_SERVICE_CARD_HEIGHT,
  SIXTH_SERVICE_CARD_HEIGHT,
} from "src/constantServices/serviceCardHeights";
import {PATHS} from "src/routes/routes";
import styles from "src/pages/services/releaseDistributionPage/ReleaseDistributionPage.module.scss";

export function ReleaseDistributionPage() {
  const {t: translate} = useTranslation("releaseDistribution");

  // Описываем все карточки в массиве
  const cards = [
    {
      key: "card1",
      image: videosImg,
      imageLeft: true,
      height: SECOND_SERVICE_CARD_HEIGHT,
      description: (
        <>
          <p>
            {translate("card1.text1")}
          </p>
          <p>
            {translate("card1.text2")}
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
      image: contentImg,
      imageLeft: false,
      height: SECOND_SERVICE_CARD_HEIGHT,
      description: (
        <>
          <p>
            {translate("card2.text1")}
          </p>
          <p>
            {translate("card2.text2")}
          </p>
          <ul>
            {(translate("card2.list", {returnObjects: true}) as string[]).map((item, i) => (
              <li key={i}>
                {item}
              </li>
            ))}
          </ul>
          <p>
            <strong>
              {translate("card2.closing")}
            </strong>
          </p>
        </>
      ),
    },
    {
      key: "card3",
      image: postEditImg,
      imageLeft: true,
      height: SIXTH_SERVICE_CARD_HEIGHT,
      description: (
        <>
          <p>
            {translate("card3.text1")}
          </p>
          <p>
            {translate("card3.text2")}
          </p>
          <ul>
            {(translate("card3.list", {returnObjects: true}) as string[]).map((item, i) => (
              <li key={i}>
                {item}
              </li>
            ))}
          </ul>
          <p>
            <strong>
              {translate("card3.closing")}
            </strong>
          </p>
        </>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.breadcrumb}>
        {translate("breadcrumb.releasedistribution")}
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
          buttonUrl={PATHS.contacts} // Кнопка автоматически для всех карточек
          buttonText={translate("buttonText")}
        />
      ))}
    </div>
  );
}
