import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {useNavigate} from "react-router-dom";
import {axiosArtistsInstance} from "src/api/axiosInstance";
import heroAvif from "src/assets/images/sl_artist.avif";
import heroJpg from "src/assets/images/sl_artist.jpg";
import heroWebp from "src/assets/images/sl_artist.webp";
import {PATHS} from "src/routes/routes";
import styles from "src/pages/bookArtist/BookArtistPage.module.scss";

interface Artist {
  id: number;
  name: string;
  photoUrl: string;
}

export function BookArtistPage() {
  const {t} = useTranslation("bookArtist");
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchArtists() {
      try {
        const response = await axiosArtistsInstance.get<Artist[]>("/artists");
        setArtists(response.data);

      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }
    fetchArtists();
  }, [t]);

  if (loading) {
    return (
      <p>
        {t("loading.artists")}
      </p>
    );
  }

  if (error) {
    return (
      <p>
        {t("errors.error")}
        {" "}
        {error}
      </p>
    );
  }

  return (
    <section className={styles.section}>
      <div className={styles.hero}>
        <picture className={styles.titleImagePicture}>
          <source
            srcSet={heroAvif}
            type="image/avif"
          />
          <source
            srcSet={heroWebp}
            type="image/webp"
          />
          <img
            src={heroJpg}
            alt={t("hero.imageAlt")}
            loading="lazy"
            className={styles.titleImage}
          />
        </picture>
        {/* <img
          src={heroFoto}
          alt={t("hero.alt")}
          className={styles.heroImage}
        /> */}
        <h1 className={styles.heroTitle}>
          {t("artists.title")}
        </h1>
      </div>

      {/* <h6 className={styles.text}>
        {t("artists.examples")}
      </h6> */}
      <h1 className={styles.title}>
        {t("artists.title")}
      </h1>

      <div className={styles.grid}>
        {artists.map((artist) => (
          <div
            key={artist.id}
            className={styles.card}
          >
            <div className={styles.imageWrapper}>
              <img
                src={artist.photoUrl}
                alt={t("artists.photoAlt", {name: artist.name})}
                className={styles.photo}
                loading="lazy"
              />
              <div className={styles.overlay}>
                <p className={styles.hoverText}>
                  {t("artists.hoverText")}
                </p>
                <button
                  className={styles.button}
                  onClick={() =>
                    navigate(PATHS.artist.replace(":id", artist.id.toString()))
                  }
                >
                  {t("artists.moreAndBooking")}
                </button>
              </div>
              <h2 className={styles.name}>
                {artist.name}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
