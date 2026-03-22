import React from "react";
import {useTranslation} from "react-i18next";
import LabrityBigBlack from "src/assets/icons/big_logo_Black.svg";
import MakarovText from "src/assets/icons/MAKAROV_big.svg";
import MakarovLogo from "src/assets/icons/MakarovLogo.svg";
import styles from "src/components/partner/Partner.module.scss";

export function Partner() {
  const {t: translate} = useTranslation("partner");
  const pageUnderTitle1 = translate("undertitle1");

  return (
    <section className={styles.PartnerContainer}>
      <div className={styles.UnderTitle}>
        <p className={styles.UnderTitlep2}>
          {pageUnderTitle1}
        </p>
      </div>
      <div className={styles.PartnerLogosContainer}>

        <div className={styles.PartnerImageContainer}>

          <a
            href="/home"
            aria-label={translate("ITSupportLinkDescription")}
          >
            <img
              className={styles.PartnerImage2}
              src={LabrityBigBlack}
              alt={translate("Lbraity")}
            />

          </a>

          <a
            href="https://makarovstudios.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={translate("partner.linkDescription")}
          >
            <img
              className={styles.PartnerImage2}
              src={MakarovText}
              alt={translate("makarovTextAlt")}
            />
          </a>

          <a
            href="https://www.instagram.com/mawzon_producer?igsh=MWgzem1yaDMzbjltNA%3D%3D&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={translate("partner.linkDescription")}
          >
            <img
              className={styles.PartnerImage2}
              src={MakarovLogo}
              alt={translate("makarovLogoAlt")}
            />
          </a>

        </div>

      </div>
    </section>
  );
}
