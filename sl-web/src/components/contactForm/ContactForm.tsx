import React, {useEffect, useRef, useState} from "react";
import ReCAPTCHA from "react-google-recaptcha";
import {useTranslation} from "react-i18next";
import Select, {SingleValue} from "react-select";
import {sendContactForm} from "src/components/contactForm/sendContactForm";
import styles from "src/components/contactForm/ContactForm.module.scss";

type Option = { value: string; label: string };

export function ContactForm() {
  const {t} = useTranslation("contactsForm");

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
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaTime, setCaptchaTime] = useState<number | null>(null);

  const [showCaptchaModal, setShowCaptchaModal] = useState(false);

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage(null);
        // eslint-disable-next-line no-magic-numbers
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  useEffect(() => {
    if (submitError) {
      const timer = setTimeout(() => {
        setSubmitError(null);
        // eslint-disable-next-line no-magic-numbers
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [submitError]);

  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const MESSAGE_LIMIT = 1000;
  const CONSENT_TEXT = t("form.consent");
  const subjects = t("form.subjects", {returnObjects: true}) as string[];
  // eslint-disable-next-line no-magic-numbers
  const CAPTCHA_TTL_MS = 2 * 60 * 1000;

  const isCaptchaExpired = () => {
    if (!captchaToken || !captchaTime) {
      return true;
    }

    return Date.now() - captchaTime > CAPTCHA_TTL_MS;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSelectChange = (option: SingleValue<Option>) => {
    setFormData({...formData, subject: option ? option.value : ""});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const allFieldsFilled = Object.values(formData).every((v) => v.trim() !== "");
    if (!allFieldsFilled) {
      setSubmitError(t("errors.fillAll"));

      return;
    }

    if (!accepted) {
      setSubmitError(t("errors.acceptConsent"));

      return;
    }

    if (!captchaToken) {
      setSubmitError(t("errors.confirmCaptcha"));
      setShowCaptchaModal(true);

      return;
    }

    if (isCaptchaExpired()) {
      setSubmitError(t("errors.confirmCaptcha"));
      setShowCaptchaModal(true);

      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setSuccessMessage(null);

    try {
      await sendContactForm({
        name: `${formData.firstname} ${formData.lastname}`,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        consent: accepted,
        recaptchaToken: captchaToken,
      });

      setSuccessMessage(t("form.success"));

      setFormData({
        firstname: "",
        lastname: "",
        email: "",
        subject: "",
        message: "",
      });
      setAccepted(false);
      setCaptchaToken(null);
      setCaptchaTime(null);
      recaptchaRef.current?.reset();
    } catch (err: unknown) {
      setSuccessMessage(null);

      const errorCode = (err as { errorCode?: string })?.errorCode;

      switch (errorCode) {
        case "NETWORK":
          setSubmitError(t("errors.network"));
          break;

        case "CAPTCHA":
          setSubmitError(t("errors.confirmCaptcha"));
          break;

        case "SERVER":
          setSubmitError(t("errors.server"));
          break;

        default:
          setSubmitError(t("errors.server"));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConsentChange = () => {
    const allFieldsFilled = Object.values(formData).every((v) => v.trim() !== "");
    if (!allFieldsFilled) {
      setSubmitError(t("errors.fillAll"));

      return;
    }

    const newAccepted = !accepted;
    setAccepted(newAccepted);
    setSubmitError(null);

    if (newAccepted) {
      if (!captchaToken || isCaptchaExpired()) {
        setShowCaptchaModal(true);
      }
    } else {
      setShowCaptchaModal(false);
    }
  };

  return (
    <>
      <form
        className={styles.container}
        onSubmit={handleSubmit}
      >
        <h2 className={styles.title}>
          {t("form.title")}
        </h2>
        <p className={styles.subtitle}>
          {t("form.subtitle")}
          <br />
          {t("form.subtitleNote")}
        </p>

        <div className={styles.formGroup}>
          <label className={styles.formGroupLabel}>
            {t("form.lastname")}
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
            {t("form.firstname")}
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
            {t("form.email")}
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
            {t("form.subject")}
          </label>
          <Select
            options={subjects.map((s) => ({value: s, label: s}))}
            value={formData.subject ? {value: formData.subject, label: formData.subject} : null}
            onChange={handleSelectChange}
            placeholder={t("form.subjectPlaceholder")}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.formGroupLabel}>
            {t("form.message")}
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
              {t("form.messageHint")}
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

        {submitError && (
          <p className={styles.error}>
            {submitError}
          </p>
        )}

        {successMessage && (
          <p className={styles.success}>
            {successMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting || isCaptchaExpired()}
          className={styles.submitBtn}
        >
          {isSubmitting ? t("form.sending") : t("form.submit")}
        </button>

      </form>

      {showCaptchaModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <ReCAPTCHA
              sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
              ref={recaptchaRef}
              onChange={(token) => {
                if (token) {
                  setCaptchaToken(token);
                  setCaptchaTime(Date.now());
                  setShowCaptchaModal(false);
                  setSubmitError(null);
                }
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}
