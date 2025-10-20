// Src/pages/thankyou/ThankYouPage.tsx

import React, {useEffect, useState} from "react";
import BackgroundImage from "src/assets/images/sl_hero.avif";
import {AppRoutes, CtaButtonProps} from "src/components/constant/constant";
import {MessageHero} from "src/components/MessageHero/MessageHero";
import styles from "src/pages/thankyou/ThankYouPage.module.scss";

// Define the structure for the button data
interface MessageData {
    title: string;
    message: string;
    ctaButtons: CtaButtonProps[]; // Используем импортированный тип
}

// Define the data structure for the page content
interface MessageData {
    title: string;
    message: string;
    ctaButtons: CtaButtonProps[];
}

export const ThankYouPage: React.FC = () => {
  // State: Tracks if the main visual content (background image) is loaded
  const [isContentReady, setIsContentReady] = useState(false);

  // Define all text and button data for the MessageHero component
  const thankYouData: MessageData = {
    title: "Vielen Dank für deine Anfrage!",
    message: "Wir werden uns in Kürze mit dir in Verbindung setzen.",
    ctaButtons: [
      {
        // NOTE: AppRoutes.HOME must be compatible with the 'to' prop type in Link.tsx
        to: AppRoutes.HOME,
        text: "Zurück zur Startseite",
        isPrimary: true, // This button will use the .filled style in MessageHero
      },
      {
        to: AppRoutes.CONTACTS,
        text: "Kontakt",
        isPrimary: false, // This button will use the .outlined style
      },
    ],
  };

  // UseEffect to track content loading (background image)
  useEffect(() => {
    let isCancelled = false;
    const img = new Image();
    img.src = BackgroundImage;

    const handleLoadOrError = () => {
      if (!isCancelled) {
        // Set content ready once the background image is loaded
        setIsContentReady(true);
      }
    };

    img.onload = handleLoadOrError;
    img.onerror = handleLoadOrError;

    // Cleanup function
    return () => {
      isCancelled = true;
      img.onload = null;
      img.onerror = null;
    };
  }, []);

  return (
    <div className={styles.container}>

      {/* Background image is always present */}
      <img
        src={BackgroundImage}
        alt="Background"
        className={styles.background}
      />

      {/* 🚀 Use the embedded MessageHero component when content is ready */}
      {isContentReady && (
        <MessageHero
          title={thankYouData.title}
          message={thankYouData.message}
          ctaButtons={thankYouData.ctaButtons}
        />
      )}
    </div>
  );
};
