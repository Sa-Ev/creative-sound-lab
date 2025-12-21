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
            to={buildPath("artists")}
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
              to={buildPath("artists")}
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

/// import {useCallback, useEffect, useState} from "react";
// import {useTranslation} from "react-i18next";
// import {NavLink, useLocation} from "react-router-dom";
// import logo from "src/assets/logos/SL_logo.png";
// import {buildPath} from "src/routes/routes";
// import styles from "src/components/header/Header.module.scss";

// export function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const {t: translate, i18n} = useTranslation("nav");
//   const location = useLocation();

//   const closeMenu = useCallback(() => setIsMenuOpen(false), []);

//   // 🔒 Disable scroll when menu is open
//   useEffect(() => {
//     document.body.style.overflow = isMenuOpen ? "hidden" : "";

//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [isMenuOpen]);

//   // ⌨️ Close on ESC key
//   useEffect(() => {
//     const handleKeyDown = (event: KeyboardEvent) => {
//       if (event.key === "Escape") {
//         closeMenu();
//       }
//     };
//     if (isMenuOpen) {
//       document.addEventListener("keydown", handleKeyDown);
//     }

//     return () => document.removeEventListener("keydown", handleKeyDown);
//   }, [isMenuOpen, closeMenu]);

//   // 🚪 Close when navigating
//   useEffect(() => closeMenu(), [location.pathname, closeMenu]);

//   const handleLanguageChange = (lang: string): void => {
//     void i18n.changeLanguage(lang);
//   };

//   const linkClass = ({isActive}: { isActive: boolean }): string =>
//     `${styles.link} ${isActive ? styles.linkActive : ""}`;

//   // 🌐 SEO Structured Data
//   const structuredData = {
//     "@context": "https://schema.org",
//     "@type": "Organization",
//     name: "TLSG Studio",
//     alternateName: "Das kreative Labor von Sergiy Grachov",
//     description:
//       "TLSG Studio — kreative Design- und Technologiestudio mit Sitz in Münster, Deutschland.",
//     url: "https://placeholder.com", // Заменить на реальный домен
//     logo: "https://placeholder.com/assets/logos/SL_logo.png", // Заменить на реальный путь
//     email: "tlsgstudio@gmail.com",
//     telephone: "+49 151 25938806",
//     address: {
//       "@type": "PostalAddress",
//       addressLocality: "Münster",
//       addressCountry: "Germany",
//     },
//     founder: {
//       "@type": "Person",
//       name: "Sergiy Grachov",
//     },
//     contactPoint: {
//       "@type": "ContactPoint",
//       contactType: "Customer Support",
//       email: "tlsgstudio@gmail.com",
//       telephone: "+49 151 25938806",
//       availableLanguage: ["German", "English"],
//     },
//     sameAs: [],
//   };

//   return (
//     <header className={styles.header}>
//       {/* SEO structured data */}
//       <script type="application/ld+json">
//         {JSON.stringify(structuredData)}
//       </script>

//       <div className={styles.container}>
//         {/* === LOGO === */}
//         <NavLink
//           to={buildPath("home")}
//           className={styles.logo}
//           onClick={closeMenu}
//           aria-label={translate("home")}
//         >
//           <img
//             src={logo}
//             alt="TLSG Studio Logo"
//           />
//         </NavLink>

//         {/* === DESKTOP NAVIGATION === */}
//         <nav
//           className={styles.nav}
//           aria-label={translate("mainNavigation")}
//         >
//           <NavLink
//             to={buildPath("home")}
//             className={linkClass}
//           >
//             {translate("home")}
//           </NavLink>
//           <NavLink
//             to={buildPath("services")}
//             className={linkClass}
//           >
//             {translate("services")}
//           </NavLink>
//           <NavLink
//             to={buildPath("artists")}
//             className={linkClass}
//           >
//             {translate("projects")}
//           </NavLink>
//           <NavLink
//             to={buildPath("about")}
//             className={linkClass}
//           >
//             {translate("about")}
//           </NavLink>
//           <NavLink
//             to={buildPath("contacts")}
//             className={linkClass}
//           >
//             {translate("contact")}
//           </NavLink>
//         </nav>

//         {/* === LANGUAGE SWITCH (DESKTOP) === */}
//         <div
//           className={styles.languageSwitchCustom}
//           role="group"
//           aria-label={translate("languageSwitcher")}
//         >
//           <span
//             className={`${styles.langOption} ${
//               i18n.language === "de" ? styles.activeLang : ""
//             }`}
//             onClick={() => handleLanguageChange("de")}
//           >
//             DE
//           </span>
//           <span className={styles.divider} />
//           <span
//             className={`${styles.langOption} ${
//               i18n.language === "en" ? styles.activeLang : ""
//             }`}
//             onClick={() => handleLanguageChange("en")}
//           >
//             EN
//           </span>
//         </div>

//         {/* === BURGER BUTTON === */}
//         <button
//           type="button"
//           className={`${styles.burger} ${isMenuOpen ? styles.burgerOpen : ""}`}
//           aria-label={
//             isMenuOpen ? translate("closeMenu") : translate("openMenu")
//           }
//           aria-expanded={isMenuOpen}
//           aria-controls="mobile-menu"
//           onClick={() => setIsMenuOpen((prev) => !prev)}
//         >
//           <span />
//           <span />
//           <span />
//         </button>
//       </div>

//       {/* === MOBILE DRAWER === */}
//       <div
//         id="mobile-menu"
//         className={`${styles.drawer} ${isMenuOpen ? styles.drawerOpen : ""}`}
//         role="dialog"
//         aria-modal="true"
//         aria-label={translate("mobileMenu")}
//         onClick={closeMenu}
//       >
//         <aside
//           className={`${styles.drawerPanel} ${
//             isMenuOpen ? styles.drawerPanelOpen : ""
//           }`}
//           onClick={(e) => e.stopPropagation()}
//         >
//           <button
//             type="button"
//             className={styles.drawerClose}
//             aria-label={translate("closeMenu")}
//             onClick={closeMenu}
//           />

//           <nav
//             className={styles.drawerNav}
//             aria-label={translate("mobileNavigation")}
//           >
//             <NavLink
//               to={buildPath("home")}
//               className={linkClass}
//             >
//               {translate("home")}
//             </NavLink>
//             <NavLink
//               to={buildPath("services")}
//               className={linkClass}
//             >
//               {translate("services")}
//             </NavLink>
//             <NavLink
//               to={buildPath("artists")}
//               className={linkClass}
//             >
//               {translate("projects")}
//             </NavLink>
//             <NavLink
//               to={buildPath("about")}
//               className={linkClass}
//             >
//               {translate("about")}
//             </NavLink>
//             <NavLink
//               to={buildPath("contacts")}
//               className={linkClass}
//             >
//               {translate("contact")}
//             </NavLink>
//           </nav>

//           {/* === LANGUAGE SWITCH (MOBILE) === */}
//           <div
//             className={styles.languageSwitchMobile}
//             role="group"
//             aria-label={translate("languageSwitcher")}
//           >
//             <span
//               className={`${styles.langOption} ${
//                 i18n.language === "de" ? styles.activeLang : ""
//               }`}
//               onClick={() => handleLanguageChange("de")}
//             >
//               DE
//             </span>
//             <span className={styles.divider} />
//             <span
//               className={`${styles.langOption} ${
//                 i18n.language === "en" ? styles.activeLang : ""
//               }`}
//               onClick={() => handleLanguageChange("en")}
//             >
//               EN
//             </span>
//           </div>
//         </aside>
//       </div>
//     </header>
//   );
// }

