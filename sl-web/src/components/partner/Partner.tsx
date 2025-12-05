import React from "react";
import {useTranslation} from "react-i18next";
import styles from "src/components/partner/Partner.module.scss";

export function Partner() {

  const {t: translate} = useTranslation("partner");
  const pageUnderTitle1 = translate("undertitle1");
  const pageUnderTitle2 = translate("undertitle2");

  return (
    <div className={styles.PartnerContainer}>
      <div className={styles.UnderTitle}>
        <p className={styles.UnderTitlep1}>
          {pageUnderTitle1}
        </p>
        <p className={styles.UnderTitlep2}>
          {pageUnderTitle2}
        </p>
      </div>
      <a href="https://makarovstudios.com/">
        <div className={styles.PartnerImageContainer}>
          <img
            className={styles.PartnerImage}
            src="src/assets/images/MakarovLogo.svg"
            alt=""
          />
          <img
            className={styles.PartnerImage2}
            src="src/assets/images/MAKAROV.svg"
            alt=""
          />
        </div>
      </a>
    </div>
  );
}
