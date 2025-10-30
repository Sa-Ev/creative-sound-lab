import React, {useCallback, useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {NavLink, useLocation} from "react-router-dom";
import logo from "src/assets/logos/SL_logo.png";
import {buildPath} from "src/routes/routes";
import styles from "src/components/header/Header.module.scss";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const {t, i18n} = useTranslation("nav");
  const location = useLocation();

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };
    if (isMenuOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen, closeMenu]);

  useEffect(() => closeMenu(), [location.pathname]);

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  const linkClass = ({isActive}: { isActive: boolean }) =>
    `${styles.link} ${isActive ? styles.linkActive : ""}`;

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <NavLink
          to={buildPath("home")}
          className={styles.logo}
          onClick={closeMenu}
        >
          <img
            src={logo}
            alt="Logo"
          />
        </NavLink>

        <nav
          className={styles.nav}
          aria-label="Main Navigation"
        >
          <NavLink
            to={buildPath("home")}
            className={linkClass}
          >
            {t("home")}
          </NavLink>
          <NavLink
            to={buildPath("services")}
            className={linkClass}
          >
            {t("services")}
          </NavLink>
          <NavLink
            to={buildPath("projects")}
            className={linkClass}
          >
            {t("projects")}
          </NavLink>
          <NavLink
            to={buildPath("about")}
            className={linkClass}
          >
            {t("about")}
          </NavLink>
          <NavLink
            to={buildPath("contacts")}
            className={linkClass}
          >
            {t("contact")}
          </NavLink>
        </nav>

        <div className={styles.languageSwitchCustom}>
          <span
            className={`${styles.langOption} ${i18n.language === "de" ? styles.activeLang : ""}`}
            onClick={() => handleLanguageChange("de")}
          >
            DE
          </span>
          <span className={styles.divider} />
          <span
            className={`${styles.langOption} ${i18n.language === "en" ? styles.activeLang : ""}`}
            onClick={() => handleLanguageChange("en")}
          >
            EN
          </span>
        </div>

        <button
          type="button"
          className={`${styles.burger} ${isMenuOpen ? styles.burgerOpen : ""}`}
          aria-label={isMenuOpen ? t("closeMenu") : t("openMenu")}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`${styles.drawer} ${isMenuOpen ? styles.drawerOpen : ""}`}
        role="dialog"
        aria-modal="true"
        onClick={closeMenu}
      >
        <aside
          className={`${styles.drawerPanel} ${isMenuOpen ? styles.drawerPanelOpen : ""}`}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className={styles.drawerClose}
            aria-label={t("closeMenu")}
            onClick={closeMenu}
          />

          <nav
            className={styles.drawerNav}
            aria-label="Mobile Navigation"
          >
            <NavLink
              to={buildPath("home")}
              className={linkClass}
            >
              {t("home")}
            </NavLink>
            <NavLink
              to={buildPath("services")}
              className={linkClass}
            >
              {t("services")}
            </NavLink>
            <NavLink
              to={buildPath("projects")}
              className={linkClass}
            >
              {t("projects")}
            </NavLink>
            <NavLink
              to={buildPath("about")}
              className={linkClass}
            >
              {t("about")}
            </NavLink>
            <NavLink
              to={buildPath("contacts")}
              className={linkClass}
            >
              {t("contact")}
            </NavLink>
          </nav>

          <div className={styles.languageSwitchMobile}>
            <span
              className={`${styles.langOption} ${i18n.language === "de" ? styles.activeLang : ""}`}
              onClick={() => handleLanguageChange("de")}
            >
              DE
            </span>
            <span className={styles.divider} />
            <span
              className={`${styles.langOption} ${i18n.language === "en" ? styles.activeLang : ""}`}
              onClick={() => handleLanguageChange("en")}
            >
              EN
            </span>
          </div>
        </aside>
      </div>
    </header>
  );
}
