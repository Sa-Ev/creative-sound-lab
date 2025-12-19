import React from "react";
import {useTranslation} from "react-i18next";
import MakarovText from "src/assets/images/MAKAROV.svg";
import MakarovLogo from "src/assets/images/MakarovLogo.svg";
import styles from "src/components/partner/Partner.module.scss";

export function Partner() {
  const {t: translate} = useTranslation("partner");

  const pageUnderTitle1 = translate("undertitle1");
  const pageUnderTitle2 = translate("undertitle2");

  return (
    <section className={styles.PartnerContainer}>
      <div className={styles.UnderTitle}>
        <p className={styles.UnderTitlep1}>
          {pageUnderTitle1}
        </p>
        <p className={styles.UnderTitlep2}>
          {pageUnderTitle2}
        </p>
      </div>

      <a
        href="https://makarovstudios.com/"
        aria-label={translate("partner.linkDescription")}
      >
        <div className={styles.PartnerImageContainer}>
          <img
            className={styles.PartnerImage}
            src={MakarovLogo}
            alt={translate("partner.makarovLogoAlt")}
          />
          <img
            className={styles.PartnerImage2}
            src={MakarovText}
            alt={translate("partner.makarovTextAlt")}
          />
        </div>
      </a>
    </section>
  );
}
