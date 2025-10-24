import React, {useCallback, useEffect, useState} from "react";
import {NavLink, useLocation} from "react-router-dom";
import logo from "src/assets/logos/SL_logo.png";
import {buildPath} from "src/routes/routes";
import styles from "src/components/header/Header.module.scss";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const linkClass = ({isActive}: { isActive: boolean }) =>
    `${styles.link} ${isActive ? styles.linkActive : ""}`;

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  useEffect(() => {
    const body = document.body;
    if (isMenuOpen) {
      body.style.overflow = "hidden";
    } else {
      body.style.overflow = "";
    }

    return () => {
      body.style.overflow = "";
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

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen, closeMenu]);

  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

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
          aria-label="Hauptnavigation"
        >
          <NavLink
            to={buildPath("home")}
            className={linkClass}
          >
            Startseite
          </NavLink>
          <NavLink
            to={buildPath("services")}
            className={linkClass}
          >
            Leistungen
          </NavLink>
          <NavLink
            to={buildPath("projects")}
            className={linkClass}
          >
            Künstler
          </NavLink>
          <NavLink
            to={buildPath("about")}
            className={linkClass}
          >
            Über uns
          </NavLink>
          <NavLink
            to={buildPath("contacts")}
            className={linkClass}
          >
            Kontakt
          </NavLink>
        </nav>

        <div className={styles.languageSwitchCustom}>
          <span className={`${styles.langOption} ${styles.link}`}>
            DE
          </span>
          <span className={styles.divider} />
          <span className={`${styles.langOption} ${styles.link}`}>
            EN
          </span>
        </div>

        <button
          type="button"
          className={`${styles.burger} ${isMenuOpen ? styles.burgerOpen : ""}`}
          aria-label={isMenuOpen ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen(prev => !prev)}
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
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            className={styles.drawerClose}
            aria-label="Menü schließen"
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
              Startseite
            </NavLink>
            <NavLink
              to={buildPath("services")}
              className={linkClass}
            >
              Leistungen
            </NavLink>
            <NavLink
              to={buildPath("projects")}
              className={linkClass}
            >
              Künstler
            </NavLink>
            <NavLink
              to={buildPath("about")}
              className={linkClass}
            >
              Über uns
            </NavLink>
            <NavLink
              to={buildPath("contacts")}
              className={linkClass}
            >
              Kontakt
            </NavLink>

            <div className={styles.languageSwitchMobile}>
              <span className={`${styles.langOption} ${styles.link}`}>
                DE
              </span>
              <span className={styles.divider} />
              <span className={`${styles.langOption} ${styles.link}`}>
                EN
              </span>
            </div>
          </nav>
        </aside>
      </div>
    </header>
  );
}
