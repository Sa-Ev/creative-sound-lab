import {useState} from "react";
import {Link} from "react-router-dom";
import {axiosInstance} from "src/api/axiosInstance";
import styles from "src/pages/admin/Auth/Auth.module.scss";

export function ForgotPassword() {
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  // Обработчик сброса пароля
  const handleResetPassword = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();

    if (!email) {
      setError("Bitte geben Sie Ihre E-Mail-Adresse ein");

      return;
    }

    // Проверка формата email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Bitte geben Sie eine gültige E-Mail-Adresse ein");

      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const response = await axiosInstance.post("/auth/reset-password", {email});

      const responseData = response.data as {
        message: string;
        debug?: {
          tempPassword: string;
          expiresAt: string;
        };
      };

      let displayMessage = responseData.message;

      // В режиме разработки показываем временный пароль
      if (responseData.debug?.tempPassword) {
        displayMessage += ` (Temporäres Passwort: ${responseData.debug.tempPassword})`;
      }

      setMessage(displayMessage);
    } catch (err: unknown) {
      const resetError = err as { response?: { data?: { message?: string } } };
      setError(resetError.response?.data?.message || "Fehler beim Zurücksetzen des Passworts");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authBox}>
        <h1 className={styles.authTitle}>
          Passwort-Wiederherstellung
        </h1>

        {error && <div className={styles.errorMessage}>
          {error}
        </div>}
        {message && (
          <div className={styles.successMessage}>
            {message}
            <div className={styles.infoMessage}>
              Sie haben ein temporäres Passwort per E-Mail erhalten.
              Ändern Sie es innerhalb einer Stunde.
            </div>
          </div>
        )}

        <form
          onSubmit={handleResetPassword}
          className={styles.authForm}
        >
          <div className={styles.formGroup}>
            <label
              htmlFor="email"
              className={styles.formLabel}
            >
              E-mail
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.formInput}
              placeholder="admin@example.com"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={styles.submitButton}
          >
            {loading ? "Wird gesendet..." : "Passwort zurücksetzen"}
          </button>

          <div className={styles.authFooter}>
            <Link
              to="/app-data"
              className={styles.authLink}
            >
              Zurück zum Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
