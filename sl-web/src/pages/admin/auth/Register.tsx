import {useState} from "react";
import {Link} from "react-router-dom";
import {axiosInstance} from "src/api/axiosInstance";
import {logger} from "src/utils/logger";
import styles from "src/pages/admin/auth/Auth.module.scss";

const MIN_PASSWORD_LENGTH = 8;
const SUCCESS_MESSAGE_DURATION = 2000; // 2 seconds

export function Register() {
  const [email, setEmail] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleRegister = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();

    if (!email || !fullName || !username || !password) {
      setError("Bitte füllen Sie alle Felder aus");

      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Bitte geben Sie eine gültige E-Mail-Adresse ein");

      return;
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      setError("Das Passwort muss mindestens 8 Zeichen lang sein");

      return;
    }

    try {
      setLoading(true);
      setError("");

      await axiosInstance.post("/auth/register", {
        email,
        fullName,
        username,
        password,
      });

      setSuccessMessage("Registrierung erfolgreich! Sie werden weitergeleitet...");

      // After 2 seconds, redirect to login page
      setTimeout(() => {
        window.location.href = "/app-data";
      }, SUCCESS_MESSAGE_DURATION);

    } catch (err: unknown) {
      const registerError = err as { response?: { data?: { message?: string } } };
      logger.error("Registrierungsfehler:", registerError.response?.data || registerError);
      setError(registerError.response?.data?.message || "Registrierungsfehler");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authBox}>
        <h1 className={styles.authTitle}>
          Admin-Registrierung
        </h1>

        {error && <div className={styles.errorMessage}>
          {error}
        </div>}

        {successMessage && <div className={styles.successMessage}>
          {successMessage}
        </div>}

        <form
          onSubmit={handleRegister}
          className={styles.authForm}
        >
          <div className={styles.formGroup}>
            <label
              htmlFor="email"
              className={styles.formLabel}
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.formInput}
              placeholder="admin@example.com"
              disabled={loading || !!successMessage}
            />
          </div>

          <div className={styles.formGroup}>
            <label
              htmlFor="fullName"
              className={styles.formLabel}
            >
              Vor- und Nachname
            </label>
            <input
              type="text"
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={styles.formInput}
              placeholder="Max Mustermann"
              disabled={loading || !!successMessage}
            />
          </div>

          <div className={styles.formGroup}>
            <label
              htmlFor="username"
              className={styles.formLabel}
            >
              Benutzername
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={styles.formInput}
              placeholder="admin"
              disabled={loading || !!successMessage}
            />
          </div>

          <div className={styles.formGroup}>
            <label
              htmlFor="password"
              className={styles.formLabel}
            >
              Passwort
            </label>
            <div className={styles.passwordInputWrapper}>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={styles.formInput}
                placeholder="••••••••"
                disabled={loading || !!successMessage}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={styles.passwordToggle}
                aria-label={showPassword ? "Passwort verbergen" : "Passwort anzeigen"}
                disabled={loading || !!successMessage}
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !!successMessage}
            className={styles.submitButton}
          >
            {loading ? "Registrierung läuft..." : "REGISTRIEREN"}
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
