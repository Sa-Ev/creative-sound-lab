// Import React from "react";
// import {useNavigate} from "react-router-dom";
// import Separator from "src/assets/svg/Separator.svg";
// import styles from "./Breadcrumbs.module.scss";

// interface BreadcrumbItem {
//   label: string;
//   path?: string; // Если путь не указан — это текущая страница
// }

// interface BreadcrumbsProps {
//   items: BreadcrumbItem[];
// }

// export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({items}) => {
//   const navigate = useNavigate();

//   return (
//     <nav className={styles.breadcrumbs}>
//       {items.map((item, index) => {
//         const isLast = index === items.length - 1;

//         return (
//           <React.Fragment key={index}>
//             {!isLast
//               ? (
//                 <button
//                   onClick={() => item.path && navigate(item.path)}
//                   className={`${styles.breadcrumbLink} ${index === 0 ? styles.breadcrumbHome : styles.breadcrumbBack}`}
//                 >
//                   {index === 0
//                     ? item.label
//                     : <span className={styles.breadcrumbText}>
//                       {item.label}
//                     </span>}
//                 </button>
//               )
//               : (
//                 <span className={styles.breadcrumbCurrent}>
//                   {item.label}
//                 </span>
//               )}

//             {index < items.length - 1 && (
//               <span className={styles.breadcrumbSeparator}>
//                 <img
//                   src={Separator}
//                   alt=""
//                   className={styles.icon_separator}
//                 />
//               </span>
//             )}
//           </React.Fragment>
//         );
//       })}
//     </nav>
//   );
// };
