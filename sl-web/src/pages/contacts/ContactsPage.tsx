import React from "react";
import {Helmet} from "react-helmet-async";
import {useTranslation} from "react-i18next";
import {FaLinkedinIn} from "react-icons/fa";
import {MdEmail, MdPhone} from "react-icons/md";
import {SiFacebook, SiInstagram, SiWhatsapp, SiYoutube} from "@icons-pack/react-simple-icons";
import leftContactFoto from "src/assets/images/left_contact.avif";
import rightContactFoto from "src/assets/images/right_contact.avif";
import heroFoto from "src/assets/images/sl_contacts.avif";
import {ContactForm} from "src/components/contactForm/ContactForm";
import styles from "src/pages/contacts/ContactsPage.module.scss";

export function ContactsPage () {
  const {t} = useTranslation("contacts");

  return (
    <>

      <Helmet>
        <title>
          {t("seoTitle")}
        </title>
        <meta
          name="description"
          content={t("seoDescription")}
        />
      </Helmet>
      <div className={styles.section}>
        <div className={styles.hero}>
          <img
            src={heroFoto}
            alt={t("hero.alt")}
            className={styles.heroImage}
          />
          <h1 className={styles.heroTitle}>
            {t("contacts.title")}
          </h1>
        </div>
        <div className={styles.sectionCart}>
          <div className={styles.cart}>

            <div className={styles.leftCart}>
              <div className={styles.contactFormContainer}>
                <ContactForm />
              </div>

              <img
                src={leftContactFoto}
                className={styles.left_contactImage}
              />
            </div>

            <div className={styles.rightCart}>
              <img
                src={rightContactFoto}
                className={styles.contactImage}
              />
              <div className={styles.overlayContent}>
                <div className={styles.topBlock}>
                  <h2 className={styles.topBlockTitle}>
                    {t("info.title")}
                  </h2>

                  <p className={styles.topBlockText}>
                    {t("info.description")}
                  </p>

                </div>

                <div className={styles.bottomBlock}>
                  <div className={styles.infoBlock}>
                    <div className={styles.infoRow}>
                      <a
                        href="tel:+4915125938806"
                        className={styles.clickable}
                      >
                        <span className={styles.icon}>
                          <MdPhone />
                        </span>
                      </a>
                      <div>
                        <div className={styles.label}>
                          {t("info.phoneLabel")}
                        </div>

                        <a
                          href="tel:+4915125938806"
                          className={styles.value + " " + styles.clickable}
                        >
                          +49 151 25938806
                        </a>
                      </div>
                    </div>

                    <div className={styles.infoRow}>
                      <a
                        href="mailto:tlsgstudio@gmail.com"
                        className={styles.clickable}
                      >
                        <span className={styles.icon}>
                          <MdEmail />
                        </span>
                      </a>
                      <div>
                        <div className={styles.label}>
                          {t("info.mailLabel")}
                        </div>

                        <a
                          href="mailto:tlsgstudio@gmail.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.value + " " + styles.clickable}
                        >
                          tlsgstudio@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className={styles.socials}>
                    <p className={styles.socialText}>
                      {t("socials.text")}
                    </p>

                    <div className={styles.socialIcons}>
                      <a
                        href="https://wa.me/4915125938806"
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        aria-label="WhatsApp"
                        className={styles.socialIcon}
                      >
                        <SiWhatsapp />
                      </a>
                      <a
                        href="https://www.instagram.com/tlsgstudio"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className={styles.socialIcon}
                      >
                        <SiInstagram />
                      </a>

                      <a
                        href="https://www.facebook.com/tlsgstudio"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                        className={styles.socialIcon}
                      >
                        <SiFacebook />
                      </a>

                      <a
                        href="https://www.linkedin.com/groups/16941018/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className={styles.socialIcon}
                      >
                        <FaLinkedinIn />
                      </a>

                      <a
                        href="https://www.youtube.com/@tlsg4330"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="YouTube"
                        className={styles.socialIcon}
                      >
                        <SiYoutube />
                      </a>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
