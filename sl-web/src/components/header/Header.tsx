import React, {useState} from "react";
import {NavLink} from "react-router-dom";
import logo from "src/assets/logos/SL_logo.png";
import {buildPath} from "src/routes/routes";
import styles from "src/components/header/Header.module.scss";

export function Header() {
  const [open, setOpen] = useState(false);
  const linkClass = ({isActive}: {isActive: boolean}) =>
    `${styles.link} ${isActive ? styles.linkActive : ""}`;

  const closeMenu = () => setOpen(false);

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
            Home
          </NavLink>
          <NavLink
            to={buildPath("services")}
            className={linkClass}
          >
            Dienstleistungen
          </NavLink>
          <NavLink
            to={buildPath("projects")}
            className={linkClass}
          >
            Projekte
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

        <button
          type="button"
          className={`${styles.burger} ${open ? styles.burgerOpen : ""}`}
          aria-label="Menü öffnen"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(v => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`}
        role="dialog"
        aria-modal="true"
      >
        <nav
          className={styles.drawerNav}
          aria-label="Mobile Navigation"
          onClick={closeMenu}
        >
          <NavLink
            to={buildPath("home")}
            className={linkClass}
          >
            Home
          </NavLink>
          <NavLink
            to={buildPath("services")}
            className={linkClass}
          >
            Dienstleistungen
          </NavLink>
          <NavLink
            to={buildPath("projects")}
            className={linkClass}
          >
            Projekte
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
      </div>
    </header>
  );
}
