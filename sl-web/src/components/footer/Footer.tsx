import React from "react";
import {NavLink} from "react-router-dom";
import {Facebook, Instagram, Mail, Youtube} from "lucide-react";
import logo from "src/assets/icons/SL_logo.png";
import {buildPath} from "src/routes/routes";
import styles from "src/components/footer/Footer.module.scss";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brandCol}>
          <NavLink
            to={buildPath("home")}
            className={styles.logo}
          >
            <img
              src={logo}
              alt="Logo"
            />
          </NavLink>
          <p className={styles.tagline}>
            Creative Sound für mutige Geschichten
          </p>
          <div className={styles.socials}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Instagram className={styles.icon} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
            >
              <Youtube className={styles.icon} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <Facebook className={styles.icon} />
            </a>
            <a
              href="mailto:hello@example.com"
              aria-label="E-Mail"
            >
              <Mail className={styles.icon} />
            </a>
          </div>
        </div>

        <nav
          className={styles.linksCol}
          aria-label="Navigation"
        >
          <span className={styles.colTitle}>
            Navigation
          </span>
          <NavLink
            to={buildPath("home")}
            className={styles.link}
          >
            Home
          </NavLink>
          <NavLink
            to={buildPath("services")}
            className={styles.link}
          >
            Dienstleistungen
          </NavLink>
          <NavLink
            to={buildPath("projects")}
            className={styles.link}
          >
            Projekte / Referenzen
          </NavLink>
          <NavLink
            to={buildPath("about")}
            className={styles.link}
          >
            Über uns
          </NavLink>
          <NavLink
            to={buildPath("contacts")}
            className={styles.link}
          >
            Kontakte
          </NavLink>
        </nav>

        <div
          className={styles.linksCol}
          aria-label="Rechtliches"
        >
          <span className={styles.colTitle}>
            Rechtliches
          </span>
          <NavLink
            to={buildPath("legalNotice")}
            className={styles.link}
          >
            Impressum
          </NavLink>
          <NavLink
            to={buildPath("privacy")}
            className={styles.link}
          >
            Datenschutz
          </NavLink>
        </div>

        <address className={styles.contactCol}>
          <span className={styles.colTitle}>
            Kontakt
          </span>
          <p className={styles.addrLine}>
            Creative Sound Lab
          </p>
          <p className={styles.addrLine}>
            Dresden, Deutschland
          </p>
          <a
            href="mailto:hello@example.com"
            className={styles.link}
          >
            hello@example.com
          </a>
          <a
            href="tel:+491234567890"
            className={styles.link}
          >
            +49 123 456 7890
          </a>
        </address>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <span>
            ©
            {new Date().getFullYear()}
            {" "}
            Creative Sound Lab. Alle Rechte vorbehalten.
          </span>
          <span className={styles.madeBy}>
            Made with ♥︎
          </span>
        </div>
      </div>
    </footer>
  );
}
