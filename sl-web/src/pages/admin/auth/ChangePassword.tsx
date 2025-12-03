import {useEffect, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {axiosInstance} from "src/api/axiosInstance";
import styles from "src/pages/admin/auth/Auth.module.scss";

const MIN_PASSWORD_LENGTH = 8;
const PASSWORD_STRENGTH_LEVELS = {
  VERY_WEAK: 1,
  WEAK: 2,
  MEDIUM: 3,
  SATISFACTORY: 4,
  STRONG: 5,
};
const REDIRECT_DELAY = 2000;
export function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState<boolean>(false);
  const [showNewPassword, setShowNewPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const navigate = useNavigate();

  // Проверка авторизации при загрузке компонента
  useEffect(() => {
    const token = sessionStorage.getItem("adminToken");
    if (!token) {
      navigate("/app-data");
    }
  }, [navigate]);

  // Passwort validation
  const validatePassword = (password: string): string | null => {
    if (password.length < MIN_PASSWORD_LENGTH) {
      return "Das Passwort muss mindestens 8 Zeichen lang sein";
    }

    return null;
  };

  // Indicator for password strength
  const getPasswordStrength = (
    password: string,
  ): {
    text: string;
    color: string;
    width: string;
  } => {
    if (!password) {
      return {text: "", color: "#e0e0e0", width: "0%"};
    }

    const criteria = [
      password.length >= MIN_PASSWORD_LENGTH,
      /\d/.test(password),
      /[A-Z]/.test(password),
      /[a-z]/.test(password),
      /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password),
    ];

    const metCriteria = criteria.filter((c) => c).length;

    switch (metCriteria) {
      case 0:
      case PASSWORD_STRENGTH_LEVELS.VERY_WEAK:
        return {text: "Sehr schwaches Passwort", color: "#f44336", width: "20%"};
      case PASSWORD_STRENGTH_LEVELS.WEAK:
        return {text: "Schwaches Passwort", color: "#ff9800", width: "40%"};
      case PASSWORD_STRENGTH_LEVELS.MEDIUM:
        return {text: "Mittleres Passwort", color: "#ffeb3b", width: "60%"};
      case PASSWORD_STRENGTH_LEVELS.SATISFACTORY:
        return {text: "Zufriedenstellendes Passwort", color: "#8bc34a", width: "80%"};
      case PASSWORD_STRENGTH_LEVELS.STRONG:
        return {text: "Starkes Passwort", color: "#4caf50", width: "100%"};
      default:
        return {text: "", color: "#e0e0e0", width: "0%"};
    }
  };

  const passwordStrength = getPasswordStrength(newPassword);

  // Change password handler
  const handleChangePassword = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();

    // Reset of previous errors
    setError("");
    setSuccess("");

    // Check if all fields are filled
    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("Bitte füllen Sie alle Felder aus");

      return;
    }

    // Check if new passwords match
    if (newPassword !== confirmPassword) {
      setError("Neues Passwort und Bestätigung stimmen nicht überein");

      return;
    }

    // Check that new password is different from current
    if (newPassword === currentPassword) {
      setError("Das neue Passwort muss sich vom aktuellen unterscheiden");

      return;
    }

    // Check if new password is strong
    const passwordError = validatePassword(newPassword);
    if (passwordError) {
      setError(passwordError);

      return;
    }

    try {
      setLoading(true);

      const token = sessionStorage.getItem("adminToken");

      // Send request for password change
      await axiosInstance.put(
        "/auth/change-password",
        {currentPassword, newPassword, confirmPassword},
        {headers: {Authorization: `Bearer ${token}`}},
      );

      setSuccess("Passwort erfolgreich geändert");

      // Clear form
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      // Redirect to homepage after 2 seconds
      setTimeout(() => {
        navigate("/");
      }, REDIRECT_DELAY);
    } catch (err: unknown) {
      const changePasswordError = err as { response?: { data?: { message?: string } } };
      setError(changePasswordError.response?.data?.message || "Fehler beim Ändern des Passworts");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authBox}>
        <h1 className={styles.authTitle}>
          Passwortänderung
        </h1>

        {error && <div className={styles.errorMessage}>
          {error}
        </div>}
        {success && <div className={styles.successMessage}>
          {success}
        </div>}

        <form
          onSubmit={handleChangePassword}
          className={styles.authForm}
        >
          <div className={styles.formGroup}>
            <label
              htmlFor="currentPassword"
              className={styles.formLabel}
            >
              Aktuelles Passwort
            </label>
            <div className={styles.passwordInputWrapper}>
              <input
                type={showCurrentPassword ? "text" : "password"}
                id="currentPassword"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className={styles.formInput}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className={styles.passwordToggle}
                aria-label={showCurrentPassword ? "Passwort verbergen" : "Passwort anzeigen"}
              >
                {showCurrentPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label
              htmlFor="newPassword"
              className={styles.formLabel}
            >
              Neues Passwort
            </label>
            <div className={styles.passwordInputWrapper}>
              <input
                type={showNewPassword ? "text" : "password"}
                id="newPassword"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className={styles.formInput}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className={styles.passwordToggle}
                aria-label={showNewPassword ? "Passwort verbergen" : "Passwort anzeigen"}
              >
                {showNewPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
            {newPassword && (
              <div className={styles.passwordStrength}>
                <div
                  className={styles.strengthBar}
                  style={{
                    width: passwordStrength.width,
                    backgroundColor: passwordStrength.color,
                  }}
                />
                <div
                  className={styles.strengthText}
                  style={{color: passwordStrength.color}}
                >
                  {passwordStrength.text}
                </div>
              </div>
            )}
          </div>

          <div className={styles.formGroup}>
            <label
              htmlFor="confirmPassword"
              className={styles.formLabel}
            >
              Passwortbestätigung
            </label>
            <div className={styles.passwordInputWrapper}>
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={styles.formInput}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className={styles.passwordToggle}
                aria-label={showConfirmPassword ? "Passwort verbergen" : "Passwort anzeigen"}
              >
                {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
            {confirmPassword && newPassword !== confirmPassword && (
              <div className={styles.errorText}>
                Die Passwörter stimmen nicht überein
              </div>
            )}
          </div>

          <div className={styles.passwordRequirements}>
            <h3 className={styles.requirementsTitle}>
              Kennwortanforderungen:
            </h3>
            <ul className={styles.requirementsList}>
              <li>
                Mindestens 8 Zeichen
              </li>
              <li>
                Mindestens 1 Ziffer
              </li>
              <li>
                Mindestens 1 Großbuchstabe
              </li>
              <li>
                Mindestens 1 Kleinbuchstabe
              </li>
              <li>
                Mindestens 1 Sonderzeichen (!@#$%^&*...)
              </li>
            </ul>
          </div>

          <div className={styles.formActions}>
            <button
              type="submit"
              disabled={loading}
              className={styles.submitButton}
            >
              {loading ? "Wird gespeichert..." : "Kennwort ändern"}
            </button>

            <Link
              to="/"
              className={styles.cancelButton}
            >
              Abbrechen
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
