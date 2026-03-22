import React from "react";
import {useTranslation} from "react-i18next";
import chartHitsImg from "src/assets/images/home/Chart-Hits.jpeg";
import eurovisionImg from "src/assets/images/home/Eurovision.jpeg";
import streamsImg from "src/assets/images/home/Milliarden Streams.jpeg";
import netflixImg from "src/assets/images/home/Netflix.jpeg";
import styles from "src/components/highlights/HighLights.module.scss";

// ── Data ─────────────────────────────────────────────────

const ITEMS = [
  {key: "eurovision", img: eurovisionImg},
  {key: "chartHits", img: chartHitsImg},
  {key: "streams", img: streamsImg},
  {key: "netflix", img: netflixImg},
] as const;

// ── Component ────────────────────────────────────────────

export function Highlights() {
  const {t} = useTranslation("highlights");

  return (
    <section className={styles.highlights}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.eyebrow}>
          <span />
          <p>
            {t("eyebrow")}
          </p>
          <span />
        </div>
        <h2 className={styles.sectionTitle}>
          {t("title")}
        </h2>
      </div>

      {/* Cards */}
      <div className={styles.grid}>
        {ITEMS.map(({key, img}) => (
          <div
            key={key}
            className={styles.card}
          >
            <div className={styles.iconWrap}>
              <img
                src={img}
                alt={t(`items.${key}.title`)}
                className={styles.cardImage}
              />
            </div>
            <h3 className={styles.cardTitle}>
              {t(`items.${key}.title`)}
            </h3>
            <p className={styles.cardText}>
              {" "}
              {t(`items.${key}.text`)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
