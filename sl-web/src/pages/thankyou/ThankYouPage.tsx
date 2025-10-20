// Src/pages/thankyou/ThankYouPage.tsx

import React, {useEffect, useState} from "react";
import BackgroundImage from "src/assets/images/sl_hero.avif";
import {AppRoutes} from "src/components/constant/constant";
import {Link} from "src/components/link/link";
import styles from "src/pages/thankyou/ThankYouPage.module.scss";

export const ThankYouPage: React.FC = () => {
  // State: Tracks if the main visual content (background image) is loaded
  const [isContentReady, setIsContentReady] = useState(false);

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

      {isContentReady && (
        <div className={styles.content}>
          <h1 className={styles.title}>
            Vielen Dank für deine Anfrage!
          </h1>
          <p className={styles.message}>
            Wir werden uns in Kürze mit dir in Verbindung setzen.
          </p>

          <div className={styles.cta}>
            <Link
              to={AppRoutes.HOME}
              className={styles.link}
            >
              Zurück zur Startseite
            </Link>

            <Link
              to={AppRoutes.CONTACTS}
              className={styles.link}
            >
              Kontakt
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
