import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {axiosInstance} from "src/api/axiosInstance";
import {Login} from "src/pages/admin/auth/Login";
import {Register} from "src/pages/admin/auth/Register";
import styles from "src/pages/admin/auth/Auth.module.scss";

/**
 * Main component for admin login and registration
 * Checks if admin exists
 */
export function AppData() {
  const [adminExists, setAdminExists] = useState<boolean | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAdminExists = async () => {
      try {
        const response = await axiosInstance.get("/auth/admin-exists");
        const exists = (response.data as {adminExists: boolean}).adminExists;
        setAdminExists(exists);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Fehler bei der Admin-Überprüfung:", error);
        // In case of error, admin does not exist
        setAdminExists(false);
      } finally {
        setLoading(false);
      }
    };

    checkAdminExists();
  }, [navigate]);

  // Schow upload indicater if loading
  if (loading) {
    return (
      <div className={styles.authContainer}>
        <div className={styles.authBox}>
          <h1 className={styles.authTitle}>
            Lädt...
          </h1>
          <p className={styles.authText}>
            System wird überprüft...
          </p>
        </div>
      </div>
    );
  }

  // If admin exists - show login form
  // If admin does not exist - show register form
  return adminExists ? <Login /> : <Register />;
}
