import React from "react";
import {useTranslation} from "react-i18next";
import LabrityBigBlack from "src/assets/icons/Big_logo_Black.svg";
import LabrityMeadleTransparent from "src/assets/icons/M_logo_transparent.svg";
import MakarovText from "src/assets/icons/MAKAROV_big.svg";
import MakarovLogo from "src/assets/icons/MakarovLogo.svg";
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
      <div className={styles.PartnerLogosContainer}>

        <div className={styles.PartnerImageContainer}>
          <a
            href="https://www.instagram.com/mawzon_producer?igsh=MWgzem1yaDMzbjltNA%3D%3D&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={translate("partner.linkDescription")}
          >
            <img
              className={styles.PartnerImage}
              src={MakarovLogo}
              alt={translate("makarovLogoAlt")}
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
        </div>

        <a
          href="/home"
          aria-label={translate("ITSupportLinkDescription")}
        >
          <div className={styles.PartnerImageContainer}>
            <img
              className={styles.PartnerImage}
              src={LabrityMeadleTransparent}
              alt={translate("Labrity")}
            />
            <img
              className={styles.PartnerImage2}
              src={LabrityBigBlack}
              alt={translate("Lbraity")}
            />
          </div>
        </a>
      </div>
    </section>
  );
}
