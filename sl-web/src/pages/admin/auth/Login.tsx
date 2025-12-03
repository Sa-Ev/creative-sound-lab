import {useEffect, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {axiosInstance} from "src/api/axiosInstance";
import {dispatchLoginEvent, setupAutoLogout} from "src/services/authService";
import {logger} from "src/utils/logger";
import styles from "src/pages/admin/auth/Auth.module.scss";

export function Login() {
  const [login, setLogin] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingCheck, setLoadingCheck] = useState<boolean>(true);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const navigate = useNavigate();

  // Check if admin exists
  useEffect(() => {
    // Setting up automatic exit
    setupAutoLogout();

    const checkAdminExists = async (): Promise<void> => {
      try {
        setLoadingCheck(true);
        const response = await axiosInstance.get("/auth/admin-exists");
        const exists = (response.data as {adminExists: boolean}).adminExists;
        logger.info("Admin exists:", exists);

        // If admin not exists, redirect to registration
        if (!exists) {
          navigate("/app-data");
        }
      } catch (err: unknown) {

        logger.error("Fehler bei der Admin-Überprüfung:", err);
      } finally {
        setLoadingCheck(false);
      }
    };

    checkAdminExists();
  }, [navigate]);

  // Login handler
  const handleLogin = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();

    if (!login || !password) {
      setError("Bitte füllen Sie alle Felder aus");

      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await axiosInstance.post("/auth/app-data", {
        login,
        password,
      });

      const responseData = response.data as {
        id: number;
        email: string;
        fullName: string;
        username: string;
        token: string;
        requirePasswordChange?: boolean;
      };

      // Serve the token
      sessionStorage.setItem("adminToken", responseData.token);
      sessionStorage.setItem("adminInfo", JSON.stringify(responseData));

      // Send successful login event
      dispatchLoginEvent();

      // If a password change is required (temporary password), we redirect to the password change page
      if (responseData.requirePasswordChange) {
        navigate("/app-data/change-password");
      } else {
        // Redirect to home page
        navigate("/");
      }
    } catch (err: unknown) {
      const loginError = err as { response?: { data?: { message?: string } } };
      setError(loginError.response?.data?.message || "Autorisierungsfehler");
    } finally {
      setLoading(false);
    }
  };

  if (loadingCheck) {
    return (
      <div className={styles.authContainer}>
        <div className={styles.authBox}>
          <h1 className={styles.authTitle}>
            Lädt...
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.authContainer}>
      <div className={styles.authBox}>
        <h1 className={styles.authTitle}>
          Admin Panel
        </h1>

        {error && <div className={styles.errorMessage}>
          {error}
        </div>}

        <form
          onSubmit={handleLogin}
          className={styles.authForm}
        >
          <div className={styles.formGroup}>
            <label
              htmlFor="login"
              className={styles.formLabel}
            >
              Login (E-Mail oder Benutzername)
            </label>
            <input
              type="text"
              id="login"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              className={styles.formInput}
              placeholder="admin@example.com"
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
            {loading ? "Anmeldung läuft..." : "ANMELDEN"}
          </button>

          <div className={styles.authFooter}>
            <Link
              to="/app-data/forgot-password"
              className={styles.authLink}
            >
              Passwort vergessen
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
