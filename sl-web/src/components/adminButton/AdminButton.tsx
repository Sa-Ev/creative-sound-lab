import {useEffect, useRef, useState} from "react";
import {useNavigate} from "react-router-dom";
import {axiosInstance} from "src/api/axiosInstance";
import {dispatchLogoutEvent} from "src/services/authService";
import styles from "src/components/AdminButton/AdminButton.module.scss";

interface AdminButtonProps {
  onLogout: () => void;
}

export function AdminButton({onLogout}: AdminButtonProps) {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close the menu when clicking outside of it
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

  // Admin deregistration handler
  const handleDeleteAdmin = async (): Promise<void> => {
    const confirmPassword = window.prompt(
      "Um das Löschen zu bestätigen, geben Sie Ihr Passwort ein:",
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
      alert("Adminregistrierung entfernt");
      navigate("/app-data");
    } catch (error: unknown) {
      // Check that is object and it has a response
      if (typeof error === "object" && error !== null && "response" in error) {
        const axiosError = error as { response?: { data?: { message?: string } } };
        alert(
          axiosError.response?.data?.message ||
          "Ein unbekannter Fehler ist aufgetreten.",
        );
      } else {
        // If is not axios error, handle it as standard error
        alert((error as Error).message || "Ein unbekannter Fehler ist aufgetreten.");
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
        ADMIN
      </button>

      {isMenuOpen && (
        <div className={styles.adminDropdownContent}>
          <button
            className={styles.adminDropdownItem}
            onClick={handleChangePassword}
          >
            Passwort ändern
          </button>

          <button
            className={styles.adminDropdownItem}
            onClick={handleCreateObject}
          >
            Objekt erstellen
          </button>

          <button
            className={styles.adminDropdownItem}
            onClick={handleDeleteAdmin}
          >
            Registrierung löschen
          </button>

          <button
            className={styles.adminDropdownItem}
            onClick={handleLogout}
          >
            Ausloggen
          </button>
        </div>
      )}
    </div>
  );
};
