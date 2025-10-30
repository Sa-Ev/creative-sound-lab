import {useEffect} from "react";
import {useTranslation} from "react-i18next";
import styles from "src/pages/notfound/NotFoundPage.module.scss";

export function NotFoundPage() {
  const {t: translate} = useTranslation();

  const handleBack = () => {
    window.history.back();
  };

  useEffect(() => {
    document.title = "404 - Page Not Found";
  }, []);

  return (
    <div className={styles.wrapper}>
      <div className={styles.overlay}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            404
          </h1>
          <h2 className={styles.subtitle}>
            {translate("notFound.title")}
          </h2>
          <p className={styles.text}>
            {translate("notFound.subtitle")}
          </p>
          <button
            className={styles.backButton}
            onClick={handleBack}
            aria-label="Go back"
          >
            {translate("notFound.button")}
          </button>
        </div>
      </div>
    </div>
  );
}
