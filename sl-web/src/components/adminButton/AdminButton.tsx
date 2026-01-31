import {useEffect, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import {useNavigate} from "react-router-dom";
import {axiosInstance} from "src/api/axiosInstance";
import {useAlert, usePrompt} from "src/components/modals/modalAPI";
import {dispatchLogoutEvent} from "src/services/authService";
import {logger} from "src/utils/logger";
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
    const confirmPassword = await prompt(
      t("adminButton.confirmDelete"),
      "",
      t("adminButton.inputTitle"),
      "password",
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
      await alert(t("adminButton.registrationRemoved"), t("adminButton.infoTitle"));
      navigate("/app-data");
    } catch (error: unknown) {
      if (typeof error === "object" && error !== null && "response" in error) {
        const axiosError = error as { response?: { data?: { message?: string } } };

        logger.error("Error when deleting admin:", axiosError);

        await alert(
          axiosError.response?.data?.message || t("adminButton.unknownError"),
          t("adminButton.infoTitle"),
        );
      } else {
        logger.error("Unexpected error when deleting admin:", error);

        await alert(
          (error as Error).message || t("adminButton.unknownError"),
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
        {t("adminButton.menu")}
      </button>

      {isMenuOpen && (
        <div className={styles.adminDropdownContent}>
          <button
            className={styles.adminDropdownItem}
            onClick={handleChangePassword}
          >
            {t("adminButton.changePassword")}
          </button>

          <button
            className={styles.adminDropdownItem}
            onClick={handleCreateObject}
          >
            {t("adminButton.createObject")}
          </button>

          <button
            className={styles.adminDropdownItem}
            onClick={handleDeleteAdmin}
          >
            {t("adminButton.deleteRegistration")}
          </button>

          <button
            className={styles.adminDropdownItem}
            onClick={handleLogout}
          >
            {t("adminButton.logout")}
          </button>
        </div>
      )}
    </div>
  );
}
