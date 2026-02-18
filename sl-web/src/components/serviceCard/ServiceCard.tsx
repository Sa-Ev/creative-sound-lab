import React from "react";
import {useTranslation} from "react-i18next";
import {Link, useNavigate} from "react-router-dom";
import styles from "src/components/serviceCard/ServiceCard.module.scss";
interface LinkItem {
  label: string;
  url: string;
}

interface ServiceCardProps {
  title: string;
  subtitle?: string;
  description: React.ReactNode;
  image: string;
  links: LinkItem[];
  imageLeft?: boolean;
  buttonText?: string;
  buttonUrl?: string;
}

export function ServiceCard({
  title,
  subtitle,
  description,
  image,
  links,
  imageLeft = true,
  buttonText,
  buttonUrl,
}: ServiceCardProps) {
  const {t: translate} = useTranslation("services");
  const navigate = useNavigate();

  return (
    <div className={`${styles.card} ${!imageLeft ? styles.reverse : ""}`}>
      <div className={styles.imageWrapper}>
        <img
          src={image}
          alt={title}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.text}>
          <h3>
            {title}
          </h3>
          {subtitle && <h4 className={styles.subtitle}>
            {subtitle}
          </h4>}
          <p className={styles.description}>
            {description}
          </p>

          <div className={styles.links}>
            {links.map((link, i) => (
              <Link
                key={i}
                to={link.url}
                className={styles.linkItem}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {buttonUrl && (
          <button
            className={styles.button}
            onClick={() => navigate(buttonUrl)}
          >
            {buttonText || translate("buttonText")}
          </button>
        )}
      </div>
    </div>
  );
}

// Import React from "react";
// import {useTranslation} from "react-i18next";
// import {Link, useNavigate} from "react-router-dom";
// import styles from "src/components/serviceCard/ServiceCard.module.scss";

// interface LinkItem {
//   label: string;
//   url: string;
// }

// interface ServiceCardProps {
//   title: string;
//   subtitle?: string;
//   description: React.ReactNode;
//   image: string;
//   links: LinkItem[];
//   imageLeft?: boolean;
//   buttonText?: string;
//   buttonUrl?: string;
// }

// export function ServiceCard({
//   title,
//   subtitle,
//   description,
//   image,
//   links,
//   imageLeft = true,
//   buttonText,
//   buttonUrl,
// }: ServiceCardProps) {
//   const {t: translate} = useTranslation("services");
//   const navigate = useNavigate();

//   return (
//     <div className={`${styles.card} ${!imageLeft ? styles.reverse : ""}`}>
//       <div className={styles.imageWrapper}>
//         <img
//           src={image}
//           alt={title}
//         />
//       </div>

//       <div className={styles.content}>
//         <div className={styles.text}>
//           <h3>
//             {title}
//           </h3>
//           {subtitle && <h4 className={styles.subtitle}>
//             {subtitle}
//           </h4>}
//           <p className={styles.description}>
//             {description}
//           </p>

//           <div className={styles.links}>
//             {links.map((link, i) => (
//               <Link
//                 key={i}
//                 to={link.url}
//                 className={styles.linkItem}
//               >
//                 {link.label}
//               </Link>
//             ))}
//           </div>
//         </div>

//         {buttonUrl && (
//           <button
//             className={styles.button}
//             onClick={() => navigate(buttonUrl)}
//           >
//             {buttonText || translate("buttonText")}
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }

