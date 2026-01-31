import React from "react";
import {useTranslation} from "react-i18next";
import styles from "src/pages/legal/LegalNoticePage.module.scss";

interface ImpressumSection {
  id: string;
  title?: string;
  subtitle?: string;
  content: string[] | string;
}

export function LegalNoticePage() {
  const {t: translate} = useTranslation("local");
  const sections = translate("sections", {returnObjects: true}) as ImpressumSection[];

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

      {Array.isArray(sections) &&
        sections.map((section) => (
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
              ? section.content.map(renderContent)
              : renderContent(section.content, 0)}
          </div>
        ))}
    </div>
  );
}
