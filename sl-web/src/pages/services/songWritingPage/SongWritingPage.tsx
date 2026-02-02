import React from "react";
import {useTranslation} from "react-i18next";
import personalSongsImg from "src/assets/images/personalSongs.avif";
import professionalSongImg from "src/assets/images/professionalSong.avif";
import {SimpleServiceCard} from "src/components/simpleServiceCard/SimpleServiceCard";
import {FOURTH_SERVICE_CARD_HEIGHT, SEVENTH_SERVICE_CARD_HEIGHT} from "src/constantServices/serviceCardHeights";
import {PATHS} from "src/routes/routes";
import styles from "src/pages/services/songWritingPage/SongWritingPage.module.scss";

export function SongWritingPage() {
  const {t: translate} = useTranslation("songwriting");

  const cards = [
    {
      key: "card1",
      image: personalSongsImg,
      imageLeft: true,
      height: FOURTH_SERVICE_CARD_HEIGHT,
      description: (
        <>
          <p>
            {translate("card1.text1")}
          </p>
          <ul>
            <li>
              {translate("card1.list.0")}
            </li>
            <li>
              {translate("card1.list.1")}
            </li>
            <li>
              {translate("card1.list.2")}
            </li>
          </ul>
          <p>
            <strong>
              {translate("card1.priceBold")}
            </strong>
            {" "}
            {translate("card1.priceText")}
          </p>
          <p>
            <strong>
              {translate("card1.closingBold")}
            </strong>
            <br />
            {translate("card1.closingText")}
          </p>
        </>
      ),
    },
    {
      key: "card2",
      image: professionalSongImg,
      imageLeft: false,
      height: SEVENTH_SERVICE_CARD_HEIGHT,
      description: (
        <>
          <p>
            {translate("card2.text1")}
          </p>
          <ul>
            <li>
              {translate("card2.list.0")}
            </li>
            <li>
              {translate("card2.list.1")}
            </li>
            <li>
              {translate("card2.list.2")}
            </li>
          </ul>
          <p>
            {translate("card2.text2")}
          </p>
          <p>
            <strong>
              {translate("card2.howTitle")}
            </strong>
          </p>
          <ol className={styles.steps}>
            <li>
              <strong>
                {translate("card2.steps.0.title")}
              </strong>
              {" "}
              {translate("card2.steps.0.text")}
            </li>
            <li>
              <strong>
                {translate("card2.steps.1.title")}
              </strong>
              {" "}
              {translate("card2.steps.1.text")}
            </li>
            <li>
              <strong>
                {translate("card2.steps.2.title")}
              </strong>
              {" "}
              {translate("card2.steps.2.text")}
            </li>
          </ol>
        </>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.breadcrumb}>
        {translate("breadcrumb.home")}
        {" "}
        &gt;
        {translate("breadcrumb.services")}
        {" "}
        &gt;
        {translate("breadcrumb.songwriting")}
      </div>

      {cards.map(({key, image, imageLeft, height, description}) => (
        <SimpleServiceCard
          key={key}
          title={translate(`${key}.title`)}
          alt={translate(`${key}.title`)}
          height={height} // Высота из констант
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
