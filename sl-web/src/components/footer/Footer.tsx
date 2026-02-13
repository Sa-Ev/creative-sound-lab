import React from "react";
import {Helmet} from "react-helmet-async";
import {useTranslation} from "react-i18next";
import {NavLink} from "react-router-dom";
import {SiFacebook, SiInstagram, SiWhatsapp} from "@icons-pack/react-simple-icons";
import {buildPath} from "src/routes/routes";
import styles from "src/components/footer/Footer.module.scss";

export function Footer() {
  const {t: translate} = useTranslation(["footer", "common"]);

  const phone = translate("contact.phone")?.replace(/\s+/g, "") || "";
  const email = translate("contact.email")?.trim() || "";

  return (
    <footer className={styles.footer}>
      <Helmet>
        <title>
          TLSG Studio – Musik- & Sounddesign Münster
        </title>
        <meta
          name="description"
          content="TLSG Studio – Kreatives Musik Sounddesign-Studio in Münster. Professionelle Audioproduktion, Mixing Mastering."
        />
      </Helmet>

      <div className={styles.upperBlock}>
        <div className={styles.container}>
          {/* ===== Left Section ===== */}
          <div className={styles.leftZone}>
            <NavLink
              to={buildPath("home")}
              className={styles.logo}
            >
              <img
                src="/SL_logo.png"
                alt="TLSG Studio Logo"
                className={styles.logo}
                loading="lazy"
              />
            </NavLink>
            <p className={styles.text1}>
              {translate("text1", {defaultValue: "Ihre kreative Agentur"})}
            </p>
            <p className={styles.text2}>
              {translate("text2", {defaultValue: "Wir schaffen Klangerlebnisse, die inspirieren"})}
            </p>
          </div>

          {/* ===== Right Section ===== */}
          <div className={styles.rightZone}>
            {/* Navigation */}
            <nav
              className={`${styles.column} ${styles.navigation}`}
              aria-label={translate("navigation.title")}
            >
              <span className={styles.colTitle}>
                {translate("navigation.title")}
              </span>
              <NavLink
                to={buildPath("home")}
                className={styles.link}
              >
                {translate("navigation.home")}
              </NavLink>
              <NavLink
                to={buildPath("services")}
                className={styles.link}
              >
                {translate("navigation.services")}
              </NavLink>
              <NavLink
                to={buildPath("about")}
                className={styles.link}
              >
                {translate("navigation.about")}
              </NavLink>
              <NavLink
                to={buildPath("contacts")}
                className={styles.link}
              >
                {translate("navigation.contacts")}
              </NavLink>
            </nav>

            {/* Legal Section */}
            <nav
              className={`${styles.column} ${styles.rechtliches}`}
              aria-label={translate("legal.title")}
            >
              <span className={styles.colTitle}>
                {translate("legal.title")}
              </span>
              <NavLink
                to={buildPath("privacy")}
                className={styles.link}
              >
                {translate("legal.privacy")}
              </NavLink>
              <NavLink
                to={buildPath("legalNotice")}
                className={styles.link}
              >
                {translate("legal.legalNotice")}
              </NavLink>

              {/* Social Links */}
              <div className={styles.socials}>
                <a
                  href="https://wa.me/4915125938806"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  aria-label="WhatsApp"
                  className={styles.socialLink}
                >
                  <SiWhatsapp className={styles.icon} />
                </a>
                <a
                  href="https://www.instagram.com/tlsgstudio"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  aria-label="Instagram"
                  className={styles.socialLink}
                >
                  <SiInstagram className={styles.icon} />
                </a>
                <a
                  href="https://www.facebook.com/tlsgstudio"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  aria-label="Facebook"
                  className={styles.socialLink}
                >
                  <SiFacebook className={styles.icon} />
                </a>
              </div>
            </nav>

            {/* Contact Section with Schema.org microdata */}
            <address
              className={`${styles.column} ${styles.kontakte}`}
              aria-label={translate("contact.title")}
              itemScope
              itemType="https://schema.org/Organization"
            >
              <span
                className={styles.colTitle}
                itemProp="name"
              >
                {translate("contact.title")}
              </span>
              <a
                href={`tel:${phone}`}
                className={styles.link}
                itemProp="telephone"
              >
                {translate("contact.phone")}
              </a>
              <a
                href={`mailto:${email}`}
                className={styles.link}
                itemProp="email"
              >
                {translate("contact.email")}
              </a>
            </address>
          </div>
        </div>
      </div>

      {/* ===== Bottom Line ===== */}
      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <span dangerouslySetInnerHTML={{__html: translate("copyright", {year: new Date().getFullYear()})}} />
        </div>
      </div>
    </footer>
  );
}

/// import React from "react";
// import {useTranslation} from "react-i18next";
// import {NavLink} from "react-router-dom";
// import {SiFacebook, SiInstagram} from "@icons-pack/react-simple-icons";
// import {MessageCircle} from "lucide-react";
// import logo from "src/assets/logos/SL_logo.png";
// import {buildPath} from "src/routes/routes";
// import styles from "src/components/footer/Footer.module.scss";

// export function Footer() {
//   const {t: translate} = useTranslation(["footer", "common"]);

//   const phone = translate("contact.phone")?.replace(/\s+/g, "") || "";
//   const email = translate("contact.email")?.trim() || "";

//   return (
//     <footer className={styles.footer}>
//       <div className={styles.upperBlock}>
//         <div className={styles.container}>
//           {/* ===== Left Section ===== */}
//           <div className={styles.leftZone}>
//             <NavLink
//               to={buildPath("home")}
//               className={styles.logo}
//             >
//               <img
//                 src={logo}
//                 alt="SL Logo"
//                 loading="lazy"
//               />
//             </NavLink>
//             <p className={styles.text1}>
//               {translate("text1", {defaultValue: "Your creative agency"})}
//             </p>
//             <p className={styles.text2}>
//               {translate("text2", {defaultValue: "Creating experiences that inspire"})}
//             </p>
//           </div>

//           {/* ===== Right Section ===== */}
//           <div className={styles.rightZone}>
//             {/* Navigation */}
//             <nav
//               className={`${styles.column} ${styles.navigation}`}
//               aria-label={translate("navigation.title")}
//             >
//               <span className={styles.colTitle}>
//                 {translate("navigation.title")}
//               </span>
//               <NavLink
//                 to={buildPath("home")}
//                 className={styles.link}
//               >
//                 {translate("navigation.home")}
//               </NavLink>
//               <NavLink
//                 to={buildPath("services")}
//                 className={styles.link}
//               >
//                 {translate("navigation.services")}
//               </NavLink>
//               <NavLink
//                 to={buildPath("about")}
//                 className={styles.link}
//               >
//                 {translate("navigation.about")}
//               </NavLink>
//               <NavLink
//                 to={buildPath("contacts")}
//                 className={styles.link}
//               >
//                 {translate("navigation.contacts")}
//               </NavLink>
//             </nav>

//             {/* Legal Section */}
//             <nav
//               className={`${styles.column} ${styles.rechtliches}`}
//               aria-label={translate("legal.title")}
//             >
//               <span className={styles.colTitle}>
//                 {translate("legal.title")}
//               </span>
//               <NavLink
//                 to={buildPath("privacy")}
//                 className={styles.link}
//               >
//                 {translate("legal.privacy")}
//               </NavLink>
//               <NavLink
//                 to={buildPath("legalNotice")}
//                 className={styles.link}
//               >
//                 {translate("legal.legalNotice")}
//               </NavLink>

//               {/* Social Links */}
//               <div className={styles.socials}>
//                 <a
//                   href="https://wa.me/"
//                   target="_blank"
//                   rel="noopener noreferrer nofollow"
//                   aria-label="WhatsApp"
//                   className={styles.socialLink}
//                 >
//                   <MessageCircle className={styles.icon} />
//                 </a>
//                 <a
//                   href="https://instagram.com"
//                   target="_blank"
//                   rel="noopener noreferrer nofollow"
//                   aria-label="Instagram"
//                   className={styles.socialLink}
//                 >
//                   <SiInstagram className={styles.icon} />
//                 </a>
//                 <a
//                   href="https://facebook.com"
//                   target="_blank"
//                   rel="noopener noreferrer nofollow"
//                   aria-label="Facebook"
//                   className={styles.socialLink}
//                 >
//                   <SiFacebook className={styles.icon} />
//                 </a>
//               </div>
//             </nav>

//             {/* Contact Section with Schema.org microdata */}
//             <address
//               className={`${styles.column} ${styles.kontakte}`}
//               aria-label={translate("contact.title")}
//               itemScope
//               itemType="https://schema.org/Organization"
//             >
//               <span
//                 className={styles.colTitle}
//                 itemProp="name"
//               >
//                 {translate("contact.title")}
//               </span>
//               <a
//                 href={`tel:${phone}`}
//                 className={styles.link}
//                 itemProp="telephone"
//               >
//                 {translate("contact.phone")}
//               </a>
//               <a
//                 href={`mailto:${email}`}
//                 className={styles.link}
//                 itemProp="email"
//               >
//                 {translate("contact.email")}
//               </a>
//             </address>
//           </div>
//         </div>
//       </div>

//       {/* ===== Bottom Line ===== */}
//       <div className={styles.bottom}>
//         <div className={styles.bottomInner}>
//           <span>
//             {translate("copyright", {
//               year: new Date().getFullYear(),
//               defaultValue: `© ${new Date().getFullYear()} SL Agency. All rights reserved.`,
//             })}
//           </span>
//         </div>
//       </div>
//     </footer>
//   );
// }
