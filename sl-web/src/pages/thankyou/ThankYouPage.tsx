// Src/pages/thankyou/ThankYouPage.tsx

import React, {useEffect, useState} from "react";
import BackgroundImage from "src/assets/images/sl_hero.avif";
import {AppRoutes, LOADER_DURATION_MS} from "src/components/constant/constant";
import {Link} from "src/components/link/link";
import {MusicLoader} from "src/components/MusicLoader/MusicLoader";
import styles from "src/pages/thankyou/ThankYouPage.module.scss";

export const ThankYouPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, LOADER_DURATION_MS);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.container}>

      <img
        src={BackgroundImage}
        alt="Background"
        className={styles.background}
      />

      {isLoading
        ? (
      // FIX: Use the correct SASS class defined for the full-screen loader overlay
          <div className={styles.loaderScreen}>
            <MusicLoader />
          </div>
        ) :
        (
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
