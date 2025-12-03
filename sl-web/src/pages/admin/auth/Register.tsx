import {useEffect, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {axiosInstance} from "src/api/axiosInstance";
import styles from "src/pages/admin/auth/Auth.module.scss";

const MIN_PASSWORD_LENGTH = 8;
export function Register() {
  const [email, setEmail] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [adminExists, setAdminExists] = useState<boolean>(false);
  const [checkingAdmin, setCheckingAdmin] = useState<boolean>(true);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const navigate = useNavigate();

  // Check if admin already exists on component mount
  // Otherwise, continue with registration
  useEffect(() => {
    const checkAdminExists = async (): Promise<void> => {
      try {
        setCheckingAdmin(true);
        const response = await axiosInstance.get("/auth/admin-exists");
        const exists = (response.data as {adminExists: boolean}).adminExists;
        setAdminExists(exists);

        // If admin exists, redirect to login page
        if (exists) {
          navigate("/app-data");
        }
      } catch (err: unknown) {
        // eslint-disable-next-line no-console
        console.error("Fehler bei der Admin-Überprüfung:", err);
      } finally {
        setCheckingAdmin(false);
      }
    };

    checkAdminExists();
  }, [navigate]);

  // Register handler
  const handleRegister = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();

    // Check if all fields are filled
    if (!email || !fullName || !username || !password) {
      setError("Bitte füllen Sie alle Felder aus");

      return;
    }

    // Check email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Bitte geben Sie eine gültige E-Mail-Adresse ein");

      return;
    }

    // Check password length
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

      // After successful registration, redirect to login page
    } catch (err: unknown) {
      const registerError = err as { response?: { data?: { message?: string } } };
      // eslint-disable-next-line no-console
      console.error("Registrierungsfehler:", registerError.response?.data || registerError);
      setError(registerError.response?.data?.message || "Registrierungsfehler");
    } finally {
      setLoading(false);
    }
  };

  // If checking admin, show loading message
  if (checkingAdmin) {
    return (
      <div className={styles.authContainer}>
        <div className={styles.authBox}>
          <h1 className={styles.authTitle}>
            System wird überprüft...
          </h1>
          <p className={styles.authText}>
            Bitte warten...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.authContainer}>
      <div className={styles.authBox}>
        <h1 className={styles.authTitle}>
          Admin-Registrierung
        </h1>

        {error && <div className={styles.errorMessage}>
          {error}
        </div>}

        {adminExists
          ? (
            <div>
              <p className={styles.authText}>
                Der Administrator ist bereits im System registriert.
              </p>
              <Link
                to="/app-data"
                className={styles.authLink}
              >
                Zur Login-Seite
              </Link>
            </div>
          )
          : (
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
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={styles.passwordToggle}
                    aria-label={showPassword ? "Passwort verbergen" : "Passwort anzeigen"}
                  >
                    {showPassword ? "👁️" : "👁️‍🗨️"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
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
          )}
      </div>
    </div>
  );
}
