import {useEffect, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import {useNavigate} from "react-router-dom";
import {axiosInstance} from "src/api/axiosInstance";
import {useAlert, usePrompt} from "src/components/modals/modalAPI";
import {dispatchLogoutEvent} from "src/services/authService";
import styles from "src/components/AdminButton/AdminButton.module.scss";

interface AdminButtonProps {
  onLogout: () => void;
}

export function AdminButton({onLogout}: AdminButtonProps) {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const {t} = useTranslation("AdminButton");

  const alert = useAlert();
  const prompt = usePrompt();

  // Close menu when clicking outside of it
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleDeleteAdmin = async (): Promise<void> => {
    /// const confirmPassword = await prompt(
    //   "Um das Löschen zu bestätigen, geben Sie Ihr Passwort ein:",
    // );
    const confirmPassword = await prompt(
      t("adminButton.confirmDelete"), "", t("adminButton.inputTitle"),
    );

    if (!confirmPassword) {
      return;
    }

    try {
      const token = sessionStorage.getItem("adminToken");

      await axiosInstance.delete("/auth/delete-admin", {
        headers: {Authorization: `Bearer ${token}`},
        data: {password: confirmPassword},
      });

      sessionStorage.removeItem("adminToken");
      sessionStorage.removeItem("adminInfo");
      /// await alert("Adminregistrierung entfernt");
      await alert(t("adminButton.registrationRemoved"));
      t("adminButton.infoTitle");
      navigate("/app-data");
    } catch (error: unknown) {
      // Check that is object and it has a response
      if (typeof error === "object" && error !== null && "response" in error) {
        const axiosError = error as { response?: { data?: { message?: string } } };
        await alert(
          axiosError.response?.data?.message ||
          // "Ein unbekannter Fehler ist aufgetreten."
          t("adminButton.unknownError"),
          t("adminButton.infoTitle"),
        );
      } else {
        // If is not axios error, handle it as standard error
        /// alert((error as Error).message || "Ein unbekannter Fehler ist aufgetreten.");
        alert((error as Error).message || t("adminButton.unknownError"),
          t("adminButton.infoTitle"),
        );
      }
    }
  };

  // Password change handler
  const handleChangePassword = () => {
    setIsMenuOpen(false);
    navigate("/app-data/change-password");
  };

  // Object creation handler
  const handleCreateObject = () => {
    setIsMenuOpen(false);
    navigate("/app-data/create-object");
  };

  // Logout handler
  const handleLogout = () => {
    setIsMenuOpen(false);
    dispatchLogoutEvent();
    onLogout();
    navigate("/");
  };

  return (
    <div
      className={styles.adminDropdown}
      ref={menuRef}
    >
      <button
        className={styles.adminButton}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Admin Menu"
        aria-expanded={isMenuOpen}
      >
        {/* ADMIN */}
        {t("adminButton.menu")}
      </button>

      {isMenuOpen && (
        <div className={styles.adminDropdownContent}>
          <button
            className={styles.adminDropdownItem}
            onClick={handleChangePassword}
          >
            {/* Passwort ändern */}
            {t("adminButton.changePassword")}
          </button>

          <button
            className={styles.adminDropdownItem}
            onClick={handleCreateObject}
          >
            {/* Objekt erstellen */}
            {t("adminButton.createObject")}
          </button>

          <button
            className={styles.adminDropdownItem}
            onClick={handleDeleteAdmin}
          >
            {/* Registrierung löschen */}
            {t("adminButton.deleteRegistration")}
          </button>

          <button
            className={styles.adminDropdownItem}
            onClick={handleLogout}
          >
            {/* Ausloggen */}
            {t("adminButton.logout")}
          </button>
        </div>
      )}
    </div>
  );
};
