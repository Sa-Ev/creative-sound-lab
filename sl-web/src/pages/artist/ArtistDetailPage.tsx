import {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {deleteArtist, getArtistById} from "src/services/artistService";
import {logger} from "src/utils/logger";
import styles from "src/pages/artist/ArtistDetailPage.module.scss";

interface Artist {
  id: number;
  name: string;
  photoUrl: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  links: ArtistLink[];
}

interface ArtistLink {
  id: number;
  url: string;
  artistId: number;
}

export function ArtistDetailPage() {
  const {id} = useParams<{id: string}>();
  const navigate = useNavigate();
  const [artist, setArtist] = useState<Artist | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [deleting, setDeleting] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  useEffect(() => {
    // Check if user is admin
    const token = sessionStorage.getItem("adminToken");
    setIsAdmin(!!token);

    const loadArtistData = async () => {
      if (!id) {
        setError("Künstler-ID nicht gefunden");
        setLoading(false);

        return;
      }

      try {
        setLoading(true);
        logger.info("Loading artist data", {id});
        const artistData = await getArtistById(Number(id));
        setArtist(artistData);
        logger.info("Artist data loaded successfully", {artistName: artistData.name});
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Fehler beim Laden der Künstlerdaten";
        setError(errorMessage);
        logger.error("Error loading artist data", err, {id});
      } finally {
        setLoading(false);
      }
    };

    loadArtistData();
  }, [id]);

  const handleEdit = () => {
    if (id) {
      navigate(`/app-data/edit-object/${id}`);
    }
  };

  const handleDelete = async () => {
    if (!artist || !id) {
      return;
    }

    // Confirm deletion
    const confirmDelete = window.confirm(
      `Möchten Sie den Künstler "${artist.name}" wirklich löschen?\n\n` +
      "Dies wird auch alle zugehörigen Links entfernen.\n\n" +
      "Diese Aktion kann nicht rückgängig gemacht werden.",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setDeleting(true);
      logger.info("Deleting artist", {id, name: artist.name});

      await deleteArtist(Number(id));

      logger.info("Artist deleted successfully", {id, name: artist.name});

      // Show success message
      alert(`Künstler "${artist.name}" wurde erfolgreich gelöscht.`);

      // Redirect to artists list
      navigate("/book-artist");

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Fehler beim Löschen des Künstlers";
      setError(errorMessage);
      logger.error("Error deleting artist", err, {id, name: artist.name});

      alert(`Fehler beim Löschen: ${errorMessage}`);
    } finally {
      setDeleting(false);
    }
  };

  const handleBack = () => {
    navigate("/book-artist");
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          Künstlerdaten werden geladen...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <h2>
            Fehler
          </h2>
          <p>
            {error}
          </p>
          <button
            onClick={handleBack}
            className={styles.backButton}
          >
            Zurück zur Künstlerliste
          </button>
        </div>
      </div>
    );
  }

  if (!artist) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <h2>
            Künstler nicht gefunden
          </h2>
          <button
            onClick={handleBack}
            className={styles.backButton}
          >
            Zurück zur Künstlerliste
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button
          onClick={handleBack}
          className={styles.backButton}
        >
          ← Zurück zur Künstlerliste
        </button>
        {isAdmin && (
          <div className={styles.adminActions}>
            <button
              onClick={handleEdit}
              className={styles.editButton}
              disabled={deleting}
            >
              ✏️ Bearbeiten
            </button>
            <button
              onClick={handleDelete}
              className={styles.deleteButton}
              disabled={deleting}
            >
              {deleting ? "Wird gelöscht..." : "🗑️ Löschen"}
            </button>
          </div>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.photoSection}>
          <img
            src={artist.photoUrl}
            alt={`Foto von ${artist.name}`}
            className={styles.photo}
          />
        </div>

        <div className={styles.infoSection}>
          <h1 className={styles.name}>
            {artist.name}
          </h1>

          <div className={styles.descriptionSection}>
            <h2 className={styles.sectionTitle}>
              Biografie
            </h2>
            <p className={styles.description}>
              {artist.description}
            </p>
          </div>

          {artist.links && artist.links.length > 0 && (
            <div className={styles.linksSection}>
              <h2 className={styles.sectionTitle}>
                Links & Social Media
              </h2>
              <div className={styles.linksList}>
                {artist.links.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {link.url}
                    <span className={styles.linkIcon}>
                      🔗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className={styles.metaInfo}>
            <p>
              <strong>
                Erstellt am:
              </strong>
              {" "}
              {new Date(artist.createdAt).toLocaleDateString("de-DE", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            {artist.updatedAt !== artist.createdAt && (
              <p>
                <strong>
                  Aktualisiert am:
                </strong>
                {" "}
                {new Date(artist.updatedAt).toLocaleDateString("de-DE", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
