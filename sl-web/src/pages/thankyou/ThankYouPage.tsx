// Src/pages/thankyou/ThankYouPage.tsx

// src/pages/thankyou/ThankYouPage.tsx

import React, {useEffect, useState} from "react";
import BackgroundImage from "src/assets/images/sl_hero.avif";
import {AppRoutes, LOADER_DURATION_MS} from "src/components/constant/constant";
import {Link} from "src/components/link/link";
import {MusicLoader} from "src/components/MusicLoader/MusicLoader";
import styles from "src/pages/thankyou/ThankYouPage.module.scss";

export const ThankYouPage: React.FC = () => {
  // State 1: Tracks if all content (image, API data) is loaded
  const [isContentReady, setIsContentReady] = useState(false);

  // State 2: Tracks if the minimum required display time has passed (for smooth UX)
  const [isMinTimeElapsed, setIsMinTimeElapsed] = useState(false);

  // The loader is visible until BOTH conditions are met
  const showLoader = !isContentReady || !isMinTimeElapsed;

  // A. useEffect for minimum time duration (UX)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMinTimeElapsed(true);
    }, LOADER_DURATION_MS);

    return () => clearTimeout(timer);
  }, []);

  // B. useEffect to track content loading (making duration dynamic)
  useEffect(() => {
    let isCancelled = false;

    // 1. Check for Background Image Loading
    const img = new Image();
    img.src = BackgroundImage;

    const handleLoad = () => {
      if (!isCancelled) {
        // Content is ready once the main visual asset is loaded
        setIsContentReady(true);
      }
    };

    img.onload = handleLoad;
    img.onerror = handleLoad; // Also resolve if image fails to load, to prevent infinite loader

    // Return cleanup function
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

      {showLoader
        ? ( // Consequent block on new line
      // FIX: Using the correct .loaderScreen class with semi-transparent background
          <div className={styles.loaderScreen}>
            <MusicLoader />
          </div>
        )
        : ( // Alternate block on new line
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
                className={styles.link} // Used homeButton for primary style
              >
                Zurück zur Startseite
              </Link>

              <Link
                to={AppRoutes.CONTACTS}
                className={styles.link} // Used link for outlined style
              >
                Kontakt
              </Link>
            </div>
          </div>
        )}
    </div>
  );
};
