import React from "react";
import {useTranslation} from "react-i18next";
import styles from "src/pages/privacy/PrivacyPolicyPage.module.scss";

interface PrivacySection {
  id: string;
  title?: string;
  subtitle?: string;
  content: string[] | string;
}

export function PrivacyPolicyPage() {
  const {t: translate} = useTranslation("privacy"); // ← заменили t на translate
  const data = translate("sections", {returnObjects: true}) as PrivacySection[];

  const renderContent = (text: string, index: number) => (
    <p
      key={index}
      className={styles.paragraph}
      dangerouslySetInnerHTML={{__html: text}}
    />
  );

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        {translate("title")}
      </h1>

      {Array.isArray(data) &&
        data.map((section) => (
          <div
            key={section.id}
            className={styles.section}
          >
            {section.title && (
              <h2 className={styles.sectionTitle}>
                {section.title}
              </h2>
            )}

            {section.subtitle && (
              <h3 className={styles.sectionSubtitle}>
                {section.subtitle}
              </h3>
            )}

            {Array.isArray(section.content)
              ? section.content.map((text, i) => renderContent(text, i))
              : renderContent(section.content, 0)}
          </div>
        ))}
    </div>
  );
}
