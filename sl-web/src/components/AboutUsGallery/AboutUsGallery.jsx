import React from 'react';
import { useTranslation } from 'react-i18next';
import styles from './AboutUsGallery.module.scss';
import pageStyles from '../../pages/about/AboutPage.module.scss'; // Импортируем стили UnderTitle

export function AboutUsGallery() {
  const { t } = useTranslation("about");

  const titleGallery = t("section3.headding");
  const paragraphGallery = t("section3.paragraph");

  return (
    <>
      {/* Используем стили из AboutPage.module.scss для UnderTitle */}
      <div className={pageStyles.UnderTitle}>
        <p className={pageStyles.UnderTitlep1}>
          {paragraphGallery}
        </p>
        <p className={pageStyles.UnderTitlep2}>
          {titleGallery}
        </p>
      </div>
      <div className={styles.galleryContainer}>
        <div className={styles.grid1Item}>
          <img
            className={styles.grid1Image}
            src="src/assets/images/AboutUs_Galerie_1.avif"
            alt="Gallery_img1"
          />
        </div>
        <div className={styles.grid2Item}>
          <img
            className={styles.grid2Image1}
            src="src/assets/images/AboutUs_Galerie_2.avif"
            alt="Gallery_img2"
          />
          <img
            className={styles.grid2Image2}
            src="src/assets/images/AboutUs_Galerie_3.avif"
            alt="Gallery_img3"
          />
        </div>
        <div className={styles.grid3Item}>
          <img
            className={styles.grid3Image}
            src="src/assets/images/AboutUs_Galerie_4.avif"
            alt="Gallery_img4"
          />
        </div>
      </div>
    </>
  );
}