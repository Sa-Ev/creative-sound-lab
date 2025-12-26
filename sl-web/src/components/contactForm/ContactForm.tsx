import React, {useRef, useState} from "react";
import ReCAPTCHA from "react-google-recaptcha";
import Select, {SingleValue} from "react-select";
import {sendContactForm} from "src/components/contactForm/sendContactForm";
import styles from "src/components/contactForm/ContactForm.module.scss";

type Option = { value: string; label: string };

export function ContactForm() {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    subject: "",
    message: "",
  });

  const [accepted, setAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [showCaptchaModal, setShowCaptchaModal] = useState(false);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const MESSAGE_LIMIT = 100;
  const CONSENT_TEXT = `
Ja, ich habe die Datenschutzerklärung gelesen und bin damit einverstanden,
dass meine Angaben zur Kontaktaufnahme und für Rückfragen elektronisch
gespeichert und verarbeitet werden. Eine Nutzung erfolgt ausschließlich
zweckgebunden zur Bearbeitung meiner Anfrage. Mit dem Absenden des Formulars
erkläre ich mich mit der Verarbeitung meiner Daten einverstanden.
`;

  const subjects = [
    "Tonstudio",
    "Videoproduktion",
    "Digital & Web",
    "Songwriting & besondere Lieder",
    "Buchung & Events",
    "Release & Distribution Service",
    "Ein anderes Thema",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSelectChange = (option: SingleValue<Option>) => {
    setFormData({...formData, subject: option ? option.value : ""});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const allFieldsFilled = Object.values(formData).every((v) => v.trim() !== "");
    if (!allFieldsFilled) {
      setSubmitError("Bitte füllen Sie alle Felder aus.");

      return;
    }
    if (!accepted) {
      setSubmitError("Bitte akzeptieren Sie die Datenschutzerklärung.");

      return;
    }
    if (!captchaToken) {
      setSubmitError("Bitte bestätigen Sie das CAPTCHA.");

      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await sendContactForm({
        name: `${formData.firstname} ${formData.lastname}`,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        consent: accepted,
        recaptchaToken: captchaToken,
      });

      alert("Nachricht erfolgreich gesendet!");
      setFormData({firstname: "", lastname: "", email: "", subject: "", message: ""});
      setAccepted(false);
      setCaptchaToken(null);
      recaptchaRef.current?.reset();
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : "Fehler beim Senden. Bitte erneut versuchen.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConsentChange = () => {
    const allFieldsFilled = Object.values(formData).every((v) => v.trim() !== "");
    if (!allFieldsFilled) {
      setSubmitError("Bitte füllen Sie zuerst das Formular aus.");

      return;
    }

    const newAccepted = !accepted;
    setAccepted(newAccepted);
    setSubmitError(null);

    if (newAccepted) {
      setShowCaptchaModal(true);
    } else {
      setShowCaptchaModal(false);
      setCaptchaToken(null);
      recaptchaRef.current?.reset();
    }
  };

  return (
    <>
      <form
        className={styles.container}
        onSubmit={handleSubmit}
      >
        <h2 className={styles.title}>
          Bei Fragen schreiben Sie uns.
        </h2>
        <p className={styles.subtitle}>
          Schreiben Sie uns – wir helfen gern!
          <br />
          Sie erhalten eine Bestätigung an Ihre E-Mail-Adresse.
        </p>

        <div className={styles.formGroup}>
          <label className={styles.formGroupLabel}>
            Name
          </label>
          <input
            type="text"
            name="lastname"
            value={formData.lastname}
            onChange={handleChange}
            required
            className={styles.formGroupInput}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.formGroupLabel}>
            Vorname
          </label>
          <input
            type="text"
            name="firstname"
            value={formData.firstname}
            onChange={handleChange}
            required
            className={styles.formGroupInput}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.formGroupLabel}>
            E-Mail
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className={styles.formGroupInput}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.formGroupLabel}>
            Thema
          </label>
          <Select
            options={subjects.map(s => ({value: s, label: s}))}
            value={formData.subject ? {value: formData.subject, label: formData.subject} : null}
            onChange={handleSelectChange}
            placeholder="Bitte wählen Sie ein Thema aus"
            styles={{
              control: (provided, state) => ({
                ...provided,
                border: "1px solid rgb(196 196 196)",
                borderRadius: "8px",
                height: "50px",
                padding: "0 8px",
                fontFamily: "Inter, sans-serif",
                fontSize: "14px",
                lineHeight: "21px",
                boxShadow: state.isFocused ? "0 0 0 1px rgb(196 196 196)" : "none",
                "&:hover": {backgroundColor: "rgb(245 245 245)"},
              }),
              singleValue: (provided) => ({
                ...provided,
                color: "#333",
              }),
              placeholder: (provided) => ({
                ...provided,
                color: "rgba(213, 213, 215, 1)",
              }),
              menu: (provided) => ({
                ...provided,
                borderRadius: "8px",
                backgroundColor: "#fff",
                boxShadow: "0 2px 6px rgb(0 0 0 / 15%)",
              }),
              option: (provided, state) => ({
                ...provided,
                color: "#333",
                backgroundColor: state.isFocused ? "rgb(245 245 245)" : "#fff",
                cursor: "pointer",
                padding: "8px 12px",
              }),
              dropdownIndicator: (provided) => ({
                ...provided,
                color: "#333",
              }),
              indicatorSeparator: () => ({display: "none"}),
            }}
          />

        </div>

        <div className={styles.formGroup}>
          <label className={styles.formGroupLabel}>
            Nachricht
          </label>
          <textarea
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            required
            maxLength={MESSAGE_LIMIT}
            className={styles.formGroupTextarea}
          />
          <div className={styles.messageInfo}>
            <span>
              Ihre Nachricht in ca. 100 Wörtern...
            </span>
            <span>
              {MESSAGE_LIMIT - formData.message.length}
            </span>
          </div>
        </div>

        <div className={styles.checkboxBlock}>
          <input
            type="checkbox"
            id="agreement"
            checked={accepted}
            onChange={handleConsentChange}
            className={styles.checkboxBlockInput}
          />
          <label htmlFor="agreement">
            {CONSENT_TEXT}
          </label>
        </div>

        {submitError && <p className={styles.error}>
          {submitError}
        </p>}

        <button
          type="submit"
          disabled={isSubmitting || !captchaToken}
          className={styles.submitBtn}
        >
          {isSubmitting ? "Wurde geschickt..." : "Schicken"}
        </button>
      </form>

      {showCaptchaModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <ReCAPTCHA
              sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
              onChange={(token) => {
                setCaptchaToken(token);
                setShowCaptchaModal(false);
                setSubmitError(null);
              }}
              ref={recaptchaRef}
            />
          </div>
        </div>
      )}
    </>
  );
}
