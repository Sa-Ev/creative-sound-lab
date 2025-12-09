import {ChangeEvent, DragEvent, FormEvent, useEffect, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import {useNavigate, useParams} from "react-router-dom";
import {
  createArtist,
  CreateArtistData,
  getArtistById,
  updateArtist,
  UpdateArtistData,
} from "src/services/artistService";
import {deleteImageFromCloudinary, uploadImage, uploadMultipleImages} from "src/services/uploadService";
import {logger} from "src/utils/logger";
import styles from "src/pages/admin/createObject/CreateObject.module.scss";

const MIN_LINKS_COUNT = 1;
const MAX_QUANTITY = 10;
const MAX_PIXELS = 1024;

export function CreateObject() {
  const navigate = useNavigate();
  const {id} = useParams<{id: string}>();
  const isEditMode = !!id;
  const {t} = useTranslation("createObject");

  // States of form
  const [name, setName] = useState<string>("");
  const [photoUrl, setPhotoUrl] = useState<string>("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [genre, setGenre] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [languages, setLanguages] = useState<string>("");
  const [country, setCountry] = useState<string>("");
  const [links, setLinks] = useState<string[]>([""]);

  // For edit mode - store original links with ID
  const [originalLinks, setOriginalLinks] = useState<{
    id: number;
    url: string;
    platform?: string;
  }[]>([]);

  // States for file uploads
  const [mainPhotoFile, setMainPhotoFile] = useState<File | null>(null);
  const [additionalPhotoFiles, setAdditionalPhotoFiles] = useState<File[]>([]);
  const [mainPhotoPreview, setMainPhotoPreview] = useState<string>("");

  // States of UI
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [initialLoading, setInitialLoading] = useState<boolean>(isEditMode);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [uploadProgress, setUploadProgress] = useState<string>("");

  // Refs
  const dropZoneRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const additionalPhotosInputRef = useRef<HTMLInputElement>(null);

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
          setMainPhotoPreview(artist.photoUrl);
          setGenre(artist.genre || "");
          setLanguages(artist.languages || "");
          setCountry(artist.country || "");
          setDescription(artist.description);

          // Load photos array
          if (artist.photos && artist.photos.length > 0) {
            const additionalPhotos = artist.photos.filter(
              (photo) => photo !== artist.photoUrl,
            );
            setPhotos(additionalPhotos);
          }

          // Save original links with ID
          if (artist.links.length > 0) {
            setOriginalLinks(
              artist.links.map((l) => ({
                id: l.id,
                url: l.url,
                platform: l.platform,
              })),
            );
            setLinks(artist.links.map((l) => l.url));
          } else {
            setOriginalLinks([]);
            setLinks([""]);
          }

          logger.info("Artist data loaded successfully", {
            artistName: artist.name,
            linksCount: artist.links.length,
            photosCount: artist.photos?.length || MIN_LINKS_COUNT,
          });
        } catch (err) {
          ///setError("Fehler beim Laden der Künstlerdaten");
          setError(t("createObject.errors.loadFailed"));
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
      /// setError("Bitte geben Sie den Namen des Künstlers ein");
      setError(t("createObject.errors.nameRequired"));

      return false;
    }

    // Check if we have main photo (either file or existing URL in edit mode)
    if (!mainPhotoFile && !photoUrl) {
      /// setError("Bitte laden Sie ein Hauptfoto hoch");
      setError(t("createObject.errors.photoRequired"));

      return false;
    }

    if (!description.trim()) {
      /// setError("Bitte geben Sie eine Beschreibung ein");
      setError(t("createObject.errors.descriptionRequired"));

      return false;
    }

    // Link validation (completed links only)
    const filledLinks = links.filter((link) => link.trim() !== "");
    for (const link of filledLinks) {
      try {
        new URL(link);
      } catch {
        /// setError(`Ungültige Link-URL: ${link}`);
        setError(t("createObject.errors.invalidUrl", {url: link}));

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
      setUploadProgress("Bilder werden hochgeladen...");

      let finalPhotoUrl = photoUrl;
      let finalPhotos: string[] = [];

      // Upload main photo if new file is selected
      if (mainPhotoFile) {
        // If replacing main photo in edit mode, delete the old one first
        if (isEditMode && photoUrl) {
          try {
            logger.info("Deleting old main photo before replacement", {oldPhotoUrl: photoUrl});
            await deleteImageFromCloudinary(photoUrl);
            logger.info("Old main photo deleted successfully");
          } catch (err) {
            logger.error("Failed to delete old main photo", err, {oldPhotoUrl: photoUrl});
          }
        }

        logger.info("Uploading main photo", {fileName: mainPhotoFile.name});
        const uploadedMainPhoto = await uploadImage(mainPhotoFile);
        finalPhotoUrl = uploadedMainPhoto.url;
        logger.info("Main photo uploaded successfully", {url: finalPhotoUrl});
      }

      // Upload additional photos if any
      if (additionalPhotoFiles.length > 0) {
        logger.info("Uploading additional photos", {count: additionalPhotoFiles.length});
        const uploadedPhotos = await uploadMultipleImages(additionalPhotoFiles);
        finalPhotos = uploadedPhotos.map((photo) => photo.url);
        logger.info("Additional photos uploaded successfully", {count: finalPhotos.length});
      } else if (photos.length > 0) {
        // Keep existing photos in edit mode
        finalPhotos = photos;
      }

      // Always include main photo first in photos array
      const allPhotos = [finalPhotoUrl, ...finalPhotos];

      setUploadProgress(
        isEditMode ? "Künstler wird aktualisiert..." : "Künstler wird erstellt...",
      );

      const filledLinks = links.filter((link) => link.trim() !== "");

      if (isEditMode && id) {
        // Editing an existing artist
        const deleteIds: number[] = [];
        const updateLinks: {id: number; url: string}[] = [];
        const newUrls: string[] = [];

        // Check original links
        originalLinks.forEach((originalLink) => {
          const currentIndex = links.findIndex(
            (link) => link === originalLink.url,
          );
          const LINK_INDEX = 1;
          if (currentIndex === -LINK_INDEX) {
            // Link was deleted
            deleteIds.push(originalLink.id);
            logger.info("Link marked for deletion", {
              id: originalLink.id,
              url: originalLink.url,
            });
          } else {
            // Link remains (can be changed)
            const currentUrl = links[currentIndex];
            if (currentUrl !== originalLink.url && currentUrl.trim() !== "") {
              // Link was updated
              updateLinks.push({id: originalLink.id, url: currentUrl});
              logger.info("Link marked for update", {
                id: originalLink.id,
                oldUrl: originalLink.url,
                newUrl: currentUrl,
              });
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
          photoUrl: finalPhotoUrl,
          photos: allPhotos,
          genre: genre || undefined,
          languages: languages || undefined,
          country: country || undefined,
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
          photosCount: allPhotos.length,
        });

        await updateArtist(Number(id), updateData);
        logger.info("Artist updated successfully", {id, name});
        /// setSuccess("Künstler erfolgreich aktualisiert!");
        setSuccess(t("createObject.success.updated"));
      } else {
        // Creating a new artist
        const createData: CreateArtistData = {
          name,
          photoUrl: finalPhotoUrl,
          photos: allPhotos,
          genre: genre || undefined,
          languages: languages || undefined,
          country: country || undefined,
          description,
          links: filledLinks.length > 0 ? {urls: filledLinks} : undefined,
        };

        logger.info("Creating a new artist", {createData});
        await createArtist(createData);
        logger.info("Artist successfully created", {name});
        /// setSuccess("Künstler erfolgreich erstellt!");
        setSuccess(t("createObject.success.created"));
      }

      const TimeOut = 2000;
      // Redirect to the artist page in 2 seconds
      setTimeout(() => {
        navigate("/book-artist");
      }, TimeOut);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error";

      const responseData = (
        err as {response?: {data?: {message?: string}}}
      )?.response?.data;

      const displayMessage =
        responseData?.message ||
        /// `Fehler beim ${isEditMode ? "Aktualisieren" : "Erstellen"} des Künstlers`;
        t(isEditMode ? "createObject.errors.updateFailed" : "createObject.errors.createFailed");
      setError(displayMessage);

      logger.error(
        `Fehler beim ${isEditMode ? "Aktualisieren" : "Erstellen"} des Künstlers`,
        err,
        {
          name,
          description,
          errorMessage,
          responseData,
        },
      );
    } finally {
      setLoading(false);
      setUploadProgress("");
    }
  };

  const handleMainPhotoChange = (file: File | null) => {
    if (!file) {
      setMainPhotoFile(null);
      setMainPhotoPreview("");

      return;
    }

    // Validate file type
    if (!file.type.startsWith("image/")) {
      /// setError("Bitte wählen Sie eine Bilddatei aus");
      setError(t("createObject.errors.invalidFileType"));

      return;
    }

    // Validate file size (max 10MB)
    const MAX_SIZE = MAX_QUANTITY * MAX_PIXELS * MAX_PIXELS;
    if (file.size > MAX_SIZE) {
      /// setError("Datei ist zu groß. Maximale Größe: 10MB");
      setError(t("createObject.errors.fileTooLarge"));

      return;
    }

    setMainPhotoFile(file);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setMainPhotoPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    setError("");
  };

  const handleRemoveMainPhoto = () => {
    setMainPhotoFile(null);
    setMainPhotoPreview("");
    setPhotoUrl("");
    setError("");
  };

  const handleAdditionalPhotosChange = (files: FileList | null) => {
    if (!files || files.length === 0) {
      return;
    }

    const filesArray = Array.from(files);
    const MAX_SIZE = MAX_QUANTITY * MAX_PIXELS * MAX_PIXELS;

    for (const file of filesArray) {
      if (!file.type.startsWith("image/")) {
        /// setError("Alle Dateien müssen Bilder sein");
        setError(t("createObject.errors.allFilesMustBeImages"));

        return;
      }
      if (file.size > MAX_SIZE) {
        /// setError(`Datei ${file.name} ist zu groß. Maximale Größe: 10MB`);
        setError(t("createObject.errors.fileNameTooLarge", {name: file.name}));

        return;
      }
    }

    setAdditionalPhotoFiles((prev) => [...prev, ...filesArray]);
    setError("");
  };

  const removeAdditionalPhoto = (index: number) => {
    setAdditionalPhotoFiles((prev) => prev.filter((_, i) => i !== index));
  };

  // Remove existing photo (in edit mode) - WITH CLOUDINARY DELETION
  const removeExistingPhoto = async (index: number) => {
    const photoToDelete = photos[index];

    if (!photoToDelete) {
      return;
    }

    try {
      logger.info("Attempting to delete photo from Cloudinary", {
        photoUrl: photoToDelete,
        index,
      });

      // Delete from Cloudinary first
      await deleteImageFromCloudinary(photoToDelete);

      logger.info("Photo deleted from Cloudinary successfully", {photoUrl: photoToDelete});

      // Remove from local state
      setPhotos((prev) => prev.filter((_, i) => i !== index));
      /// setSuccess("Foto erfolgreich gelöscht");
      setSuccess(t("createObject.photos.photoDeleted"));

      // Clear success message after 3 seconds
      const MESSAGE_TIME = 3000;
      setTimeout(() => {
        setSuccess("");
      }, MESSAGE_TIME);
    } catch (err) {
      logger.error("Failed to delete photo from Cloudinary", err, {photoUrl: photoToDelete});
      /// setError("Fehler beim Löschen des Fotos aus Cloudinary");
      setError(t("createObject.errors.deletePhotoFailed"));
    }
  };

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

    if (newLinks.length === 0 && !isEditMode) {
      setLinks([""]);
    } else {
      setLinks(newLinks);
    }

    logger.info("Link removed", {index, remainingLinks: newLinks.length});
  };

  // Drag & Drop handlers for main photo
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

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleMainPhotoChange(files[0]);
    }
  };

  const handleDropZoneClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      handleMainPhotoChange(e.target.files[0]);
    }
  };

  const handleAdditionalPhotosInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleAdditionalPhotosChange(e.target.files);
  };

  // Check if form can be submitted
  const canSubmit = () => {
    // In edit mode: must have either existing photo OR new photo
    // In create mode: must have new photo
    const hasMainPhoto = isEditMode ? (photoUrl || mainPhotoFile) : mainPhotoFile;

    return hasMainPhoto && !loading;
  };

  if (initialLoading) {
    return (
      <div className={styles.createObjectContainer}>
        <div className={styles.loading}>
          {/* Künstlerdaten werden geladen... */}
          {t("createObject.loading")}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.createObjectContainer}>
      <h2 className={styles.title}>
        {/* {isEditMode ? "Künstler bearbeiten" : "Neuen Künstler erstellen"} */}
        {isEditMode ? t("createObject.title.edit") : t("createObject.title.create")}
      </h2>

      {error && <div className={styles.errorMessage}>
        {error}
      </div>}
      {success && <div className={styles.successMessage}>
        {success}
      </div>}
      {uploadProgress && (
        <div className={styles.successMessage}>
          {uploadProgress}
        </div>
      )}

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
            {/* Name * */}
            {t("createObject.fields.name.label")}
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={styles.formInput}
            /// placeholder="z.B. Max Mustermann"
            placeholder={t("createObject.fields.name.placeholder")}
            required
          />
        </div>

        {/* Genre */}
        <div className={styles.formGroup}>
          <label
            htmlFor="genre"
            className={styles.formLabel}
          >
            {/* Genre (optional) */}
            {t("createObject.fields.genre.label")}
          </label>
          <input
            type="text"
            id="genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className={styles.formInput}
            /// placeholder="z.B. Popmusik, Rock, Jazz"
            placeholder={t("createObject.fields.genre.placeholder")}
          />
        </div>

        {/* Languages */}
        <div className={styles.formGroup}>
          <label
            htmlFor="languages"
            className={styles.formLabel}
          >
            {/* Sprachen (optional) */}
            {t("createObject.fields.languages.label")}
          </label>
          <input
            type="text"
            id="languages"
            value={languages}
            onChange={(e) => setLanguages(e.target.value)}
            className={styles.formInput}
            /// placeholder="z.B. Deutsch und Englisch"
            placeholder={t("createObject.fields.languages.placeholder")}
          />
        </div>

        {/* Country */}
        <div className={styles.formGroup}>
          <label
            htmlFor="country"
            className={styles.formLabel}
          >
            {/* Land (optional) */}
            {t("createObject.fields.country.label")}
          </label>
          <input
            type="text"
            id="country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className={styles.formInput}
            /// placeholder="z.B. Deutschland"
            placeholder={t("createObject.fields.country.placeholder")}
          />
        </div>

        {/* Main Photo Upload */}
        <div className={styles.sectionTitle}>
          {/* Hauptfoto hochladen * */}
          {t("createObject.photos.mainTitle")}
        </div>

        {/* Show current main photo if exists and no new file selected */}
        {(mainPhotoPreview || photoUrl) && (
          <div className={styles.photoPreview}>
            <img
              src={mainPhotoPreview || photoUrl}
              alt="Hauptfoto Vorschau"
              className={styles.previewImage}
            />
            <button
              type="button"
              onClick={handleRemoveMainPhoto}
              className={styles.removePhotoBtn}
              /// aria-label="Hauptfoto entfernen"
              aria-label={t("createObject.photos.removeMain")}
            >
              {/* ✕ Hauptfoto entfernen */}
              {t("createObject.photos.removeMain")}
            </button>
          </div>
        )}

        {/* Show dropzone if no main photo */}
        {!mainPhotoPreview && !photoUrl && (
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
                {/* Bild hierher ziehen oder klicken zum Auswählen */}
                {t("createObject.photos.dropZone")}
              </p>
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileChange}
                accept="image/jpeg,image/png,image/jpg,image/webp"
                style={{display: "none"}}
              />
              <p className={styles.dropZoneHint}>
                {/* Unterstützte Formate: JPG, PNG, WEBP (Max. 10MB) */}
                {t("createObject.photos.dropZoneHint")}
              </p>
            </div>
          </div>
        )}

        {/* Button to replace main photo if exists */}
        {(mainPhotoPreview || photoUrl) && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={styles.addLinkBtn}
          >
            {/* Hauptfoto ersetzen */}
            {t("createObject.photos.replaceMain")}
          </button>
        )}

        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileChange}
          accept="image/jpeg,image/png,image/jpg,image/webp"
          style={{display: "none"}}
        />

        {/* Additional Photos */}
        <div className={styles.sectionTitle}>
          {/* Zusätzliche Fotos für Karussell (optional) */}
          {t("createObject.photos.additionalTitle")}
        </div>

        {/* Display existing photos in edit mode */}
        {photos.length > 0 && (
          <div>
            <p className={styles.formLabel}>
              {/* Vorhandene Fotos: */}
              {t("createObject.photos.existingPhotos")}
            </p>
            {photos.map((photo, index) => (
              <div
                key={`existing-${index}`}
                className={styles.linkGroup}
              >
                <input
                  type="text"
                  value={photo}
                  readOnly
                  className={styles.formInput}
                />
                <button
                  type="button"
                  onClick={() => removeExistingPhoto(index)}
                  className={styles.removeLinkBtn}
                  /// aria-label="Foto entfernen"
                  aria-label={t("createObject.photos.removePhoto")}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Display new photos to upload */}
        {additionalPhotoFiles.length > 0 && (
          <div>
            <p className={styles.formLabel}>
              {/* Neue Fotos zum Hochladen: */}
              {t("createObject.photos.newPhotos")}
            </p>
            {additionalPhotoFiles.map((file, index) => (
              <div
                key={`new-${index}`}
                className={styles.linkGroup}
              >
                <input
                  type="text"
                  value={file.name}
                  readOnly
                  className={styles.formInput}
                />
                <button
                  type="button"
                  onClick={() => removeAdditionalPhoto(index)}
                  className={styles.removeLinkBtn}
                  /// aria-label="Foto entfernen"
                  aria-label={t("createObject.photos.removePhoto")}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        <input
          ref={additionalPhotosInputRef}
          type="file"
          multiple
          onChange={handleAdditionalPhotosInputChange}
          accept="image/jpeg,image/png,image/jpg,image/webp"
          style={{display: "none"}}
        />
        <button
          type="button"
          onClick={() => additionalPhotosInputRef.current?.click()}
          className={styles.addLinkBtn}
        >
          {/* + Zusätzliche Fotos auswählen */}
          {t("createObject.photos.selectAdditional")}
        </button>

        {/* Description */}
        <div className={styles.formGroup}>
          <label
            htmlFor="description"
            className={styles.formLabel}
          >
            {/* Beschreibung * */}
            {t("createObject.fields.description.label")}
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={styles.formTextarea}
            /// placeholder="Biografie des Künstlers..."
            placeholder={t("createObject.fields.description.placeholder")}
            rows={6}
            required
          />
        </div>

        {/* Links */}
        <div className={styles.sectionTitle}>
          {/* Links (optional) */}
          {t("createObject.links.title")}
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
              /// placeholder={`Link ${index + MIN_LINKS_COUNT} (z.B. https://instagram.com/...)`}
              placeholder={t("createObject.links.placeholder", {number: index + MIN_LINKS_COUNT})}
            />
            {(isEditMode || links.length > MIN_LINKS_COUNT) && (
              <button
                type="button"
                onClick={() => removeLink(index)}
                className={styles.removeLinkBtn}
                /// aria-label="Link entfernen"
                aria-label={t("createObject.links.remove")}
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
          {/* + Link hinzufügen */}
          {t("createObject.links.add")}
        </button>

        {/* Action buttons */}
        <div className={styles.formButtons}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={() => navigate("/book-artist")}
            disabled={loading}
          >
            {/* Abbrechen */}
            {t("createObject.buttons.cancel")}
          </button>
          <button
            type="submit"
            className={styles.submitButton}
            disabled={!canSubmit()}
          >
            {loading
              ? uploadProgress || t("createObject.buttons.processing")
              : isEditMode
                /// ? "Künstler aktualisieren"
                /// : "Künstler erstellen"}
                ? t("createObject.buttons.update")
                : t("createObject.buttons.create")}
          </button>
        </div>
      </form>
    </div>
  );
}
