// Src/pages/thankyou/ThankYouPage.tsx

import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import BackgroundImage from "src/assets/images/sl_hero.avif";
import {AppRoutes} from "src/components/constant/constant";
import {MessageHero} from "src/components/messageHero/MessageHero";
import styles from "src/pages/thankyou/ThankYouPage.module.scss";

interface CtaButtonProps {
    to: (typeof AppRoutes)[keyof typeof AppRoutes];
    text: string;
    isPrimary?: boolean;
}

interface MessageData {
    title: string;
    message?: string;
    ctaButtons: CtaButtonProps[];
}

export const ThankYouPage: React.FC = () => {

  const [isContentReady, setIsContentReady] = useState(false);

  const {t: translate} = useTranslation("thankyou");

  const thankYouData: MessageData = {
    title: translate("title"),
    message: translate("message"),
    ctaButtons: [
      {
        to: AppRoutes.HOME,
        text: translate("buttonHome"),
        isPrimary: true,
      },
      {
        to: AppRoutes.CONTACTS,
        text: translate("buttonContact"),
        isPrimary: false,
      },
    ],
  };

  useEffect(() => {
    let isCancelled = false;
    const img = new Image();
    img.src = BackgroundImage;

    const handleLoadOrError = () => {
      if (!isCancelled) {

        setIsContentReady(true);
      }
    };

    img.onload = handleLoadOrError;
    img.onerror = handleLoadOrError;

    return () => {
      isCancelled = true;
      img.onload = null;
      img.onerror = null;
    };
  }, []);

  return (
    <div className={styles.container}>

      <img
        src={BackgroundImage}
        alt="Background"
        className={styles.background}
      />

      {isContentReady && (
        <MessageHero
          title={thankYouData.title}
          message={thankYouData.message ?? ""}
          ctaButtons={thankYouData.ctaButtons}
        />
      )}
    </div>
  );
};
