import React, {useEffect, useState} from "react";
import BackgroundImage from "src/assets/images/sl_hero.avif";
import {MusicLoader} from "src/components/MusicLoader/MusicLoader";
import styles from "src/pages/thankyou/ThankYouPage.module.scss";

const LOADER_DURATION_MS = 5000;
const HOME_URL = "/";
const CONTACTS_URL = "/contacts";

export function ThankYouPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Setup a timer to stop the loading state after the defined duration
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, LOADER_DURATION_MS);

    return () => clearTimeout(timer);
  }, []);

  const containerStyle = {"--bg-url": `url(${BackgroundImage})`} as React.CSSProperties;

  if (isLoading) {
    return (

      <div
        className={`${styles.container} ${styles.loaderScreen}`}
        style={containerStyle}
      >
        <MusicLoader />

        <h2>
          Ihre Anfrage wird bearbeitet...
        </h2>
      </div>
    );
  }

  return (

    <div
      className={styles.container}
      style={containerStyle}
    >
      <div className={styles.content}>
        <span
          className={styles.icon}
          role="img"
          aria-label="Success"
        >
          🎵
        </span>

        <h1 className={styles.title}>
          Danke! Ihre Anfrage wurde erfolgreich gesendet.
        </h1>

        <p className={styles.message}>
          Wir schätzen Ihre Unterstützung! Bald erhalten Sie eine Bestätigungs-E-Mail.
        </p>

        <div className={styles.cta}>
          <a
            href={HOME_URL}
            className={styles.homeButton}
          >
            Zurück zur Startseite
          </a>
          <a
            href={CONTACTS_URL}
            className={styles.link}
          >
            Kontakt
          </a>
        </div>
      </div>
    </div>
  );
}
