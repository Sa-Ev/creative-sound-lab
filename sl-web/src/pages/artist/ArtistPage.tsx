import {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {useNavigate, useParams} from "react-router-dom";
/// import BookingSectionBackground from "src/assets/images/BookingSectionBackground.png";
import mapPointer from "src/assets/svg/mapPointer.svg";
import microphone from "src/assets/svg/microphone.svg";
import Separator from "src/assets/svg/Separator.svg";
import {useAlert, useConfirm} from "src/components/modals/modalAPI";
import {Artist, deleteArtist, getArtistById} from "src/services/artistService";
import {logger} from "src/utils/logger";
import {
  filterLinksByPlatforms,
  getPlatformName,
  getPlatformSvgPath,
  SocialPlatform,
} from "src/utils/socialPlatforms";
import styles from "src/pages/artist/ArtistPage.module.scss";

export function ArtistPage() {
  const {id} = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {t: tArtist} = useTranslation("artist");
  const {t: tAdmin} = useTranslation("AdminButton");

  const [artist, setArtist] = useState<Artist | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState<number>(0);
  const [deleting, setDeleting] = useState<boolean>(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const alert = useAlert();
  const confirm = useConfirm();

  useEffect(() => {
    const token = sessionStorage.getItem("adminToken");
    setIsAdmin(!!token);

    const loadArtistData = async () => {
      if (!id) {
        setError(tArtist("artist.errors.idNotFound"));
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
        const errorMessage = err instanceof Error ? err.message : tArtist("artist.errors.loadFailed");
        setError(errorMessage);
        logger.error("Error loading artist data", err, {id});
      } finally {
        setLoading(false);
      }
    };

    loadArtistData();
  }, [id, tArtist]);

  const ARTIST_PHOTO = 1;

  const handlePrevPhoto = () => {
    const photos = artist?.photos;
    if (!photos || photos.length <= ARTIST_PHOTO) {
      return;
    }

    setCurrentPhotoIndex((prev) => {
      const maxIndex = photos.length - ARTIST_PHOTO;

      return prev === 0 ? maxIndex : prev - ARTIST_PHOTO;
    });
  };

  const handleNextPhoto = () => {
    const photos = artist?.photos;
    if (!photos || photos.length <= ARTIST_PHOTO) {
      return;
    }

    setCurrentPhotoIndex((prev) => {
      const maxIndex = photos.length - ARTIST_PHOTO;

      return prev === maxIndex ? 0 : prev + ARTIST_PHOTO;
    });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) {
      return;
    }

    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartX - touchEndX;
    const swipeThreshold = 50;

    if (diffX > swipeThreshold) {
      handleNextPhoto();
    } else if (diffX < -swipeThreshold) {
      handlePrevPhoto();
    }

    setTouchStartX(null);
  };

  const handleBookArtist = () => {
    navigate(`/artists/${id}`);
  };

  const handleEdit = () => {
    if (id) {
      navigate(`/app-data/edit-object/${id}`);
    }
  };

  const handleDelete = async () => {
    if (!artist || !id) {
      return;
    }

    const confirmDelete = await confirm(
      tAdmin("adminButton.deleteConfirm", {name: artist.name}),
      tAdmin("adminButton.confirmTitle"),
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setDeleting(true);
      logger.info("Deleting artist", {id, name: artist.name});

      await deleteArtist(Number(id));

      logger.info("Artist deleted successfully", {id, name: artist.name});

      await alert(
        tAdmin("adminButton.deleteSuccess", {name: artist.name}),
        tAdmin("adminButton.infoTitle"),
      );

      navigate("/artists");
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : tAdmin("adminButton.deleteError");
      setError(errorMessage);
      logger.error("Error deleting artist", err, {id, name: artist.name});

      await alert(`${tAdmin("adminButton.deleteError")}: ${errorMessage}`);
      tAdmin("adminButton.infoTitle");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          {tArtist("artist.loading")}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <h2>
            {tArtist("artist.errors.title")}
          </h2>
          <p>
            {error}
          </p>
          <button
            onClick={() => navigate("/artists")}
            className={styles.backButton}
          >
            {tArtist("artist.backToList")}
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
            {tArtist("artist.errors.notFound")}
          </h2>
          <button
            onClick={() => navigate("/artists")}
            className={styles.backButton}
          >
            {tArtist("artist.backToList")}
          </button>
        </div>
      </div>
    );
  }

  const photos = artist?.photos && artist.photos.length > 0
    ? artist.photos
    : [artist.photoUrl];

  const socialPlatforms: SocialPlatform[] = [
    "spotify",
    "facebook",
    "youtube",
    "instagram",
    "vk",
    "ok",
  ];

  const socialLinks = artist?.links
    ? filterLinksByPlatforms(artist.links, socialPlatforms)
    : ({} as Record<SocialPlatform, null>);

  const hasAnySocialLinks = socialPlatforms.some(platform => socialLinks[platform]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        {isAdmin && (
          <div className={styles.adminActions}>
            <button
              onClick={handleEdit}
              className={styles.editButton}
              disabled={deleting}
            >
              {tAdmin("adminButton.edit")}
            </button>
            <button
              onClick={handleDelete}
              className={styles.deleteButton}
              disabled={deleting}
            >
              {deleting ? tAdmin("adminButton.deleting") : tAdmin("adminButton.delete")}
            </button>
          </div>
        )}

        <nav className={styles.breadcrumbs}>
          <button
            onClick={() => navigate("/")}
            className={styles.breadcrumbLink}
          >
            {tArtist("breadcrumbs.home")}
          </button>
          <span className={styles.breadcrumbSeparator}>
            <img
              src={Separator}
              alt=""
              className={styles.icon_separator}
            />
          </span>
          <button
            onClick={() => navigate("/artists")}
            className={styles.breadcrumbLink}
          >
            {tArtist("breadcrumbs.artists")}
          </button>
          <span className={styles.breadcrumbSeparator}>
            <img
              src={Separator}
              alt=""
              className={styles.icon_separator}
            />
          </span>
          <span className={styles.breadcrumbCurrent}>
            {artist.name}
          </span>
        </nav>
      </div>

      <div className={styles.content}>
        <div className={styles.carouselSection}>
          {photos.length > ARTIST_PHOTO && (
            <button
              onClick={handlePrevPhoto}
              className={`${styles.carouselButton} ${styles.carouselButtonLeft}`}
              aria-label={tArtist("artist.carousel.previous")}
            >
              <span className={`${styles.carouselArrowIcon} ${styles.carouselArrowLeft}`} />
            </button>
          )}

          <div
            className={styles.carousel}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className={styles.photoContainer}>
              <img
                src={photos[currentPhotoIndex]}
                alt={`${artist.name} - ${currentPhotoIndex + ARTIST_PHOTO}`}
                className={styles.photo}
              />
            </div>
          </div>

          {photos.length > ARTIST_PHOTO && (
            <div className={styles.carouselIndicators}>
              {photos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPhotoIndex(index)}
                  className={`${styles.indicator} ${index === currentPhotoIndex ? styles.indicatorActive : ""}`}
                  aria-label={`${tArtist("artist.carousel.goTo")} ${index + ARTIST_PHOTO}`}
                />
              ))}
            </div>
          )}

          {photos.length > ARTIST_PHOTO && (
            <button
              onClick={handleNextPhoto}
              className={`${styles.carouselButton} ${styles.carouselButtonRight}`}
              aria-label={tArtist("artist.carousel.next")}
            >
              <span className={`${styles.carouselArrowIcon} ${styles.carouselArrowRight}`} />
            </button>
          )}
        </div>

        <div className={styles.infoSection}>
          {artist.genre && <p className={styles.genre}>
            {artist.genre}
          </p>}

          <h3 className={styles.name}>
            {artist.name}
          </h3>

          <div className={styles.descriptionSection}>
            <p className={styles.description}>
              {artist.description}
            </p>

            {(artist.languages || artist.country) && (
              <div className={styles.languagesCountry}>
                {artist.languages && (
                  <div className={styles.item}>
                    <img
                      src={microphone}
                      alt=""
                      className={styles.iconLanguagesCountry}
                    />
                    <span className={styles.text}>
                      {artist.languages}
                    </span>
                  </div>
                )}

                {artist.country && (
                  <div className={styles.item}>
                    <img
                      src={mapPointer}
                      alt=""
                      className={styles.iconLanguagesCountry}
                    />
                    <span className={styles.text}>
                      {artist.country}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className={styles.bookingSection}>
            {/* <img
              src={BookingSectionBackground}
              alt=""
              className={styles.bookingBackground}
            /> */}
            <div className={styles.background} />
            <div className={styles.booking}>
              <h2 className={styles.bookingTitle}>
                {tArtist("artist.booking.title")}
              </h2>
              <p className={styles.bookingText}>
                {tArtist("artist.booking.description")}
              </p>
              <button
                onClick={handleBookArtist}
                className={styles.bookButton}
              >
                {tArtist("artist.booking.button")}
              </button>
            </div>
          </div>

          {/* <div className={styles.bookingSection}>
            <img
              src={BookingSectionBackground}
              alt=""
              className={styles.bookingBackground}
            />
            <div className={styles.booking}>
              <h2 className={styles.bookingTitle}>
                {tArtist("artist.booking.title")}
              </h2>
              <p className={styles.bookingText}>
                {tArtist("artist.booking.description")}
              </p>
              <button
                onClick={handleBookArtist}
                className={styles.bookButton}
              >
                {tArtist("artist.booking.button")}
              </button>
            </div>
          </div> */}

          {hasAnySocialLinks && (
            <div className={styles.socialSection}>
              <h2 className={styles.sectionTitle}>
                {tArtist("artist.social.title")}
              </h2>
              <div className={styles.socialLinks}>
                {socialPlatforms.map(platform => {
                  const link = socialLinks[platform];
                  const svgPath = getPlatformSvgPath(platform);

                  if (!link || !svgPath) {
                    return null;
                  }

                  return (
                    <a
                      key={platform}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialButton}
                    >
                      <span
                        className={styles.socialIcon}
                        data-platform={platform}
                      />
                      <span className={styles.socialText}>
                        {getPlatformName(platform)}
                        {" "}
                        →
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
