import {ChangeEvent, DragEvent, FormEvent, useEffect, useRef, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {createArtist, CreateArtistData, getArtistById, updateArtist, UpdateArtistData} from "src/services/artistService";
import {logger} from "src/utils/logger";
import styles from "src/pages/admin/CreateObject/CreateObject.module.scss";

const MIN_LINKS_COUNT = 1;
export function CreateObject() {
  const navigate = useNavigate();
  const {id} = useParams<{id: string}>();
  const isEditMode = !!id;

  // States of form
  const [name, setName] = useState<string>("");
  const [photoUrl, setPhotoUrl] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [links, setLinks] = useState<string[]>([""]);

  // For edit mode - store original links with ID
  const [originalLinks, setOriginalLinks] = useState<{id: number; url: string}[]>([]);

  // States of UI
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [initialLoading, setInitialLoading] = useState<boolean>(isEditMode);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Refs
  const dropZoneRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Data load for edit
  useEffect(() => {
    if (isEditMode && id) {
      const loadArtistData = async () => {
        try {
          setInitialLoading(true);
          logger.info("Loading artist data for edit", {id});
          const artist = await getArtistById(Number(id));

          setName(artist.name);
          setPhotoUrl(artist.photoUrl);
          setDescription(artist.description);

          // Save original links with ID
          if (artist.links.length > 0) {
            setOriginalLinks(artist.links.map((l) => ({id: l.id, url: l.url})));
            setLinks(artist.links.map((l) => l.url));
          } else {
            setOriginalLinks([]);
            setLinks([""]);
          }

          logger.info("Artist data loaded successfully", {
            artistName: artist.name,
            linksCount: artist.links.length,
          });
        } catch (err) {
          setError("Fehler beim Laden der Künstlerdaten");
          logger.error("Fehler beim Laden der Künstlerdaten", err);
        } finally {
          setInitialLoading(false);
        }
      };
      loadArtistData();
    }
  }, [isEditMode, id]);

  // Validation of required fields
  const validateForm = (): boolean => {
    if (!name.trim()) {
      setError("Bitte geben Sie den Namen des Künstlers ein");

      return false;
    }
    if (!photoUrl.trim()) {
      setError("Bitte geben Sie die Foto-URL ein");

      return false;
    }
    if (!description.trim()) {
      setError("Bitte geben Sie eine Beschreibung ein");

      return false;
    }

    // Validation URL foto
    try {
      new URL(photoUrl);
    } catch {
      setError("Bitte geben Sie eine gültige Foto-URL ein");

      return false;
    }

    // Link validation (completed links only)
    const filledLinks = links.filter((link) => link.trim() !== "");
    for (const link of filledLinks) {
      try {
        new URL(link);
      } catch {
        setError(`Ungültige Link-URL: ${link}`);

        return false;
      }
    }

    return true;
  };

  // Form submission handler
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      // Filtering empty links
      const filledLinks = links.filter((link) => link.trim() !== "");

      if (isEditMode && id) {
        // Editing an existing artist
        // Determine which links are deleted, updated or new
        const deleteIds: number[] = [];
        const updateLinks: {id: number; url: string}[] = [];
        const newUrls: string[] = [];

        // Check original links
        originalLinks.forEach((originalLink) => {
          const currentIndex = links.findIndex((link) => link === originalLink.url);

          if (currentIndex === -MIN_LINKS_COUNT) {
            // Link was deleted
            deleteIds.push(originalLink.id);
            logger.info("Link marked for update", {id: originalLink.id, url: originalLink.url});
          } else {
            // Link remains (can be changed)
            const currentUrl = links[currentIndex];
            if (currentUrl !== originalLink.url && currentUrl.trim() !== "") {
              // Link was updated
              updateLinks.push({id: originalLink.id, url: currentUrl});
              logger.info("Link marked for update", {id: originalLink.id, oldUrl: originalLink.url, newUrl: currentUrl});
            }
          }
        });

        // Check new links (those that were not in the original ones)
        filledLinks.forEach((link) => {
          const isOriginal = originalLinks.some((orig) => orig.url === link);
          if (!isOriginal) {
            newUrls.push(link);
            logger.info("New link found", {url: link});
          }
        });

        const updateData: UpdateArtistData = {
          name,
          photoUrl,
          description,
          links: {
            deleteIds: deleteIds.length > 0 ? deleteIds : undefined,
            newUrls: newUrls.length > 0 ? newUrls : undefined,
            update: updateLinks.length > 0 ? updateLinks : undefined,
          },
        };

        logger.info("Update Artist", {
          id,
          deleteIds,
          newUrls,
          updateLinks,
        });

        await updateArtist(Number(id), updateData);
        logger.info("Artist updated successfully", {id, name});
        setSuccess("Künstler erfolgreich aktualisiert!");

        // Updating an existing artist
        // const updateData: UpdateArtistData = {
        //   name,
        //   photoUrl,
        //   description,
        //   links: {newUrls: filledLinks},
        // };

        // await updateArtist(Number(id), updateData);
        // setSuccess("Künstler erfolgreich aktualisiert!");
      } else {
        // Creating a new artist
        const createData: CreateArtistData = {
          name,
          photoUrl,
          description,
          links: filledLinks.length > 0 ? {urls: filledLinks} : undefined,
        };

        logger.info("Creating a new artist", {createData});
        await createArtist(createData);
        logger.info("Artist successfully created", {name});
        setSuccess("Künstler erfolgreich erstellt!");
      }
      const TimeOut = 2000;
      // Redirect to the artist page in 2 seconds
      setTimeout(() => {
        navigate("/book-artist");
      }, TimeOut);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error
        ? err.message
        : "Unknown error";

      const responseData = (err as {response?: {data?: {message?: string}}})?.response?.data;

      const displayMessage = responseData?.message ||
        `Fehler beim ${isEditMode ? "Aktualisieren" : "Erstellen"} des Künstlers`;

      setError(displayMessage);

      logger.error(
        `Fehler beim ${isEditMode ? "Aktualisieren" : "Erstellen"} des Künstlers`,
        err,
        {
          name,
          photoUrl,
          description,
          linksCount: links.filter((l) => l.trim() !== "").length,
          errorMessage,
          responseData,
        },
      );
    } finally {
      setLoading(false);
    }
  };

  // Handlers for links
  const handleLinkChange = (index: number, value: string) => {
    const newLinks = [...links];
    newLinks[index] = value;
    setLinks(newLinks);
  };

  const addLink = () => {
    setLinks([...links, ""]);
  };

  const removeLink = (index: number) => {
    const newLinks = links.filter((_, i) => i !== index);

    // If there are no links left after deletion, add one empty field
    // Only in creation mode (not in editing mode)
    if (newLinks.length === 0 && !isEditMode) {
      setLinks([""]);
    } else {
      setLinks(newLinks);
    }

    logger.info("Link removed", {index, remainingLinks: newLinks.length});
  };

  // Drag & Drop handlers
  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (
      dropZoneRef.current &&
      !dropZoneRef.current.contains(e.relatedTarget as Node)
    ) {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    // In this case, we're not uploading files directly,
    // but simply showing the user that they can paste a URL
    setError("Bitte geben Sie die Foto-URL manuell in das Feld ein");
  };

  const handleDropZoneClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // File selection handler (can be extended to upload to server
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      // TODO: here is possible to upload file to server
      // and get image URL
      setError("File uploading function is not implemented yet. Use direct URL.");
    }
  };

  if (initialLoading) {
    return (
      <div className={styles.createObjectContainer}>
        <div className={styles.loading}>
          Künstlerdaten werden geladen...
        </div>
      </div>
    );
  }

  return (
    <div className={styles.createObjectContainer}>
      <h2 className={styles.title}>
        {isEditMode ? "Künstler bearbeiten" : "Neuen Künstler erstellen"}
      </h2>

      {error && <div className={styles.errorMessage}>
        {error}
      </div>}
      {success && <div className={styles.successMessage}>
        {success}
      </div>}

      <form
        onSubmit={handleSubmit}
        className={styles.form}
      >
        {/* Name of the artist */}
        <div className={styles.formGroup}>
          <label
            htmlFor="name"
            className={styles.formLabel}
          >
            Name *
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={styles.formInput}
            placeholder="z.B. Max Mustermann"
            required
          />
        </div>

        {/* URL foto */}
        <div className={styles.formGroup}>
          <label
            htmlFor="photoUrl"
            className={styles.formLabel}
          >
            Foto-URL *
          </label>
          <input
            type="url"
            id="photoUrl"
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
            className={styles.formInput}
            placeholder="https://example.com/photo.jpg"
            required
          />
          {photoUrl && (
            <div className={styles.photoPreview}>
              <img
                src={photoUrl}
                alt="Vorschau"
                className={styles.previewImage}
                onError={() => setError("Fehler beim Laden des Bildes. Überprüfen Sie die URL.")}
              />
            </div>
          )}
        </div>

        {/* Drag & Drop zone (for future implementation) */}
        <div className={styles.sectionTitle}>
          Foto hochladen (optional)
        </div>
        <div
          ref={dropZoneRef}
          className={`${styles.dropZone} ${isDragging ? styles.dragging : ""}`}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleDropZoneClick}
        >
          <div className={styles.dropZoneContent}>
            <p>
              <span className={styles.dropZoneIcon}>
                📁
              </span>
              Bild hierher ziehen oder klicken zum Auswählen
            </p>
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileChange}
              accept="image/jpeg,image/png,image/jpg,image/webp"
              style={{display: "none"}}
            />
            <p className={styles.dropZoneHint}>
              Oder geben Sie die Foto-URL im obigen Feld ein
            </p>
          </div>
        </div>

        {/* Description */}
        <div className={styles.formGroup}>
          <label
            htmlFor="description"
            className={styles.formLabel}
          >
            Beschreibung *
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={styles.formTextarea}
            placeholder="Biografie des Künstlers..."
            rows={6}
            required
          />
        </div>

        {/* Links */}
        <div className={styles.sectionTitle}>
          Links (optional)
        </div>
        {links.map((link, index) => (
          <div
            key={index}
            className={styles.linkGroup}
          >
            <input
              type="url"
              value={link}
              onChange={(e) => handleLinkChange(index, e.target.value)}
              className={styles.formInput}
              placeholder={`Link ${index + MIN_LINKS_COUNT} (z.B. https://instagram.com/...)`}
            />
            {/* In edit mode you can delete all links,
                in creation mode - leave at least one empty field */}
            {(isEditMode || links.length > MIN_LINKS_COUNT) && (
              <button
                type="button"
                onClick={() => removeLink(index)}
                className={styles.removeLinkBtn}
                aria-label="Link entfernen"
              >
                ✕
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={addLink}
          className={styles.addLinkBtn}
        >
          + Link hinzufügen
        </button>

        {/* Action buttons */}
        <div className={styles.formButtons}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={() => navigate("/book-artist")}
            disabled={loading}
          >
            Abbrechen
          </button>
          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading
              ? isEditMode
                ? "Wird aktualisiert..."
                : "Wird erstellt..."
              : isEditMode
                ? "Künstler aktualisieren"
                : "Künstler erstellen"}
          </button>
        </div>
      </form>
    </div>
  );
}
