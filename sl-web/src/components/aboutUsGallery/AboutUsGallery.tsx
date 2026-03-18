import React from "react";
import {useTranslation} from "react-i18next";
import styles from "src/components/aboutUsGallery/AboutUsGallery.module.scss";
import pageStyles from "src/pages/about/AboutPage.module.scss";

export function AboutUsGallery() {
  const {t: translate} = useTranslation("about");

  const titleGallery = translate("section3.headding");

  return (
    <>
      <div className={pageStyles.UnderTitle}>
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

/// import React from "react";
// import {useTranslation} from "react-i18next";
// import grid1Image from "src/assets/images/AboutUs_Galerie_1.png";
// import grid2Image from "src/assets/images/AboutUs_Galerie_2.png";
// import grid3Image from "src/assets/images/AboutUs_Galerie_3.png";
// import grid4Image from "src/assets/images/AboutUs_Galerie_4.png";
// import styles from "src/components/aboutUsGallery/AboutUsGallery.module.scss";
// import pageStyles from "src/pages/about/AboutPage.module.scss";

// export function AboutUsGallery() {
//   const {t: translate} = useTranslation("about");

//   const titleGallery = translate("section3.headding");
//   const paragraphGallery = translate("section3.paragraph");

//   return (
//     <>
//       <div className={pageStyles.UnderTitle}>
//         <p className={pageStyles.UnderTitlep1}>
//           {paragraphGallery}
//         </p>
//         <p className={pageStyles.UnderTitlep2}>
//           {titleGallery}
//         </p>
//       </div>
//       <div className={styles.galleryContainer}>
//         <div className={styles.grid1Item}>
//           <img
//             className={styles.grid1Image}
//             src={grid1Image}
//             alt="Gallery_img1"
//           />
//         </div>
//         <div className={styles.grid2Item}>
//           <img
//             className={styles.grid2Image1}
//             src={grid2Image}
//             alt="Gallery_img2"
//           />
//           <img
//             className={styles.grid2Image2}
//             src={grid3Image}
//             alt="Gallery_img3"
//           />
//         </div>
//         <div className={styles.grid3Item}>
//           <img
//             className={styles.grid3Image}
//             src={grid4Image}
//             alt="Gallery_img4"
//           />
//         </div>
//       </div>
//     </>
//   );
// }
