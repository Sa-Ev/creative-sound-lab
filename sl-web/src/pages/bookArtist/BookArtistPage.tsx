import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import heroFoto from "src/assets/images/sl_artist.avif";
import {PATHS} from "src/routes/routes";
import styles from "src/pages/bookArtist/BookArtistPage.module.scss";

interface Artist {
  id: number;
  name: string;
  photoUrl: string;
}

export function BookArtistPage() {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchArtists() {
      try {
        const apiUrl = import.meta.env.VITE_API_URL;
        if (!apiUrl) {
          throw new Error("API URL ist nicht konfiguriert");
        }
        const response = await fetch(`${apiUrl}/artists`);
        if (!response.ok) {
          throw new Error("Fehler beim Laden der Künstler");
        }
        const data = await response.json();
        setArtists(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }
    fetchArtists();
  }, []);

  if (loading) {
    return (
      <p>
        Lade Künstler....
      </p>
    );
  }
  if (error) {
    return (
      <p>
        Fehler:
        {error}
      </p>
    );
  }

  return (
    <section className={styles.section}>
      <div className={styles.hero}>
        <img
          src={heroFoto}
          alt="Hero"
          className={styles.heroImage}
        />
        <h1 className={styles.heroTitle}>
          Künstler
        </h1>
      </div>

      <h6 className={styles.text}>
        Beispiele unserer Arbeit
      </h6>
      <h1 className={styles.title}>
        Künstler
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
                alt={`Foto von ${artist.name}`}
                className={styles.photo}
                loading="lazy"
              />
              <div className={styles.overlay}>
                <p className={styles.hoverText}>
                  Biografie, Musik und die Möglichkeit, den Künstler für Ihr Event zu buchen – alles auf einen&nbsp;Klick.
                </p>
                <button
                  className={styles.button}
                  onClick={() =>
                    navigate(PATHS.artist.replace(":id", artist.id.toString()))
                  }
                >
                  Mehr & Booking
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
