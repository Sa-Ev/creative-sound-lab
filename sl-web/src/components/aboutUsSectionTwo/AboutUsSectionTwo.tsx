import React from "react";
import {useTranslation} from "react-i18next";
import section2Image from "src/assets/images/AboutUs_3.avif";
import {BackgroundTextOverlay} from "src/components/aboutUsSectionOne/backgroundTextOverlay/BackgroundTextOverlay";
import styles from "src/components/aboutUsSectionTwo/AboutUsSectionTwo.module.scss";

export function AboutUsSectionTwo() {
  const {t: translate} = useTranslation("about");

  const Section2Headding = translate("section2.headding");
  const Section2_part1 = translate("section2.paragraph_part1");
  const Section2_part2 = translate("section2.paragraph_part2");
  const Section2_part3 = translate("section2.paragraph_part3");
  const Section2_part4 = translate("section2.paragraph_part4");
  const Section2_part5 = translate("section2.paragraph_part5");
  const Section2_part6 = translate("section2.paragraph_part6");
  const Section2_part7 = translate("section2.paragraph_part7");
  const Section2_text =
    Section2_part1 +
    "\n" +
    Section2_part2 +
    "\n" +
    Section2_part3 +
    "\n" +
    Section2_part4 +
    "\n" +
    Section2_part5 +
    "\n" +
    Section2_part6;

  return (
    <div className={styles.Section2}>
      <div className={styles.Section2Content}>
        <BackgroundTextOverlay className={styles.Section2BackgroundImage} />
        <div className={styles.Section2TitleTexth1}>
          {Section2Headding}
        </div>
        <div className={styles.Section2Text}>
          <p className={styles.Section2P}>
            {Section2_text}
            <span className={styles.Section2BoldText}>
              {Section2_part7}
            </span>
          </p>
        </div>
      </div>
      <div className={styles.Section2ImageContainer}>
        <img
          src={section2Image}
          alt="Section2_img"
          className={styles.Section2Image}
        />
      </div>
    </div>

  );
}

/// import React from "react";
// import {useTranslation} from "react-i18next";
// import section2Image from "src/assets/images/AboutUs_3.png";
// import {BackgroundTextOverlay} from "src/components/aboutUsSectionOne/backgroundTextOverlay/BackgroundTextOverlay";
// import styles from "src/components/aboutUsSectionTwo/AboutUsSectionTwo.module.scss";

// export function AboutUsSectionTwo() {
//   const {t: translate} = useTranslation("about");

//   const Section2Headding = translate("section2.headding");
//   const Section2_part1 = translate("section2.paragraph_part1");
//   const Section2_part2 = translate("section2.paragraph_part2");
//   const Section2_part3 = translate("section2.paragraph_part3");
//   const Section2_part4 = translate("section2.paragraph_part4");
//   const Section2_part5 = translate("section2.paragraph_part5");
//   const Section2_text =
//     Section2_part1 +
//     "\n" +
//     Section2_part2 +
//     "\n" +
//     Section2_part3 +
//     "\n" +
//     Section2_part4 +
//     "\n" +
//     Section2_part5;

//   return (
//     <div className={styles.Section2}>
//       <div className={styles.Section2Content}>
//         <BackgroundTextOverlay className={styles.Section2BackgroundImage} />
//         <div className={styles.Section2TitleTexth1}>
//           {Section2Headding}
//         </div>
//         <div className={styles.Section2Text}>
//           <p className={styles.Section2P}>
//             {Section2_text}
//           </p>
//         </div>
//       </div>
//       <div className={styles.Section2ImageContainer}>
//         <img
//           src={section2Image}
//           alt="Section2_img"
//           className={styles.Section2Image}
//         />
//       </div>
//     </div>

//   );
// }
