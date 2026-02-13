import React from "react";
import {ServiceCard} from "src/components/serviceCard/ServiceCard";
import styles from "src/pages/services/servicesPage/ServicesPage.module.scss";

const services = [
  {
    title: "Booking",
    description: "Organisation von Konzerten und Veranstaltungen",
    link: "",
  },
  {
    title: "Digital Web",
    description: "Entwicklung von Webseiten und digitalen Lösungen",
    link: "",
  },
  {
    title: "Release Distribution",
    description: "Distribution von Releases auf Streaming-Plattformen",
    link: "",
  },
  {
    title: "Social Media",
    description: "Künstler- und Release-Promotion in sozialen Netzwerken",
    link: "",
  },
  {
    title: "Song Writing",
    description: "Songwriting und Unterstützung beim Komponieren",
    link: "",
  },
  {
    title: "Ton Studio",
    description: "Aufnahme und Mixing in einem professionellen Studio",
    link: "",
  },
  {
    title: "Video Produktion",
    description: "Dreh und Schnitt von Musikvideos",
    link: "",
  },
];

export function ServicesPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        Unsere Dienstleistungen
      </h1>
      <div className={styles.grid}>
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            title={service.title}
            description={service.description}
            link={service.link}
          />
        ))}
      </div>
    </div>
  );
}

// Import React from "react";
// import {useTranslation} from "react-i18next";
// import buchungEventsImg from "src/assets/images/Bookingevents.avif";
// import digitalWebImg from "src/assets/images/digitalweb.avif";
// import leistungenImg from "src/assets/images/leistungen.avif";
// import releaseDistributionImg from "src/assets/images/Releasedistribution.avif";
// import songwritingImg from "src/assets/images/Songwritting.avif";
// import tonstudioImg from "src/assets/images/Tonnstudio.avif";
// import videoproduktionImg from "src/assets/images/Videoproduction.avif";
// import {ServiceCard} from "src/components/serviceCard/ServiceCard";
// import {PATHS} from "src/routes/routes";
// import styles from "src/pages/services/servicesPage/ServicesPage.module.scss";

// export function ServicesPage() {
//   const {t: translate} = useTranslation("services");

//   const servicesData = [
//     {key: "tonstudio", image: tonstudioImg, imageLeft: true},
//     {key: "videoproduktion", image: videoproduktionImg, imageLeft: false},
//     {key: "digitalWeb", image: digitalWebImg, imageLeft: true},
//     {key: "songwriting", image: songwritingImg, imageLeft: false},
//     {key: "buchungEvents", image: buchungEventsImg, imageLeft: true},
//     {key: "releaseDistribution", image: releaseDistributionImg, imageLeft: false},
//   ];

//   return (
//     <main className={styles.servicesPage}>
//       {/* Hero Section */}
//       <section className={styles.hero}>
//         <img
//           src={leistungenImg}
//           alt={translate("heroTitle")}
//           className={styles.heroImage}
//         />
//         <div className={styles.heroText}>
//           <h1>
//             {translate("heroTitle")}
//           </h1>
//         </div>
//       </section>

//       {/* Header Section */}
//       <section className={styles.header}>
//         <p className={styles.subtitle}>
//           {translate("subtitle")}
//         </p>
//         <h2 className={styles.title}>
//           {translate("title")}
//         </h2>
//       </section>

//       {/* Service Cards */}
//       <section className={styles.cards}>
//         {servicesData.map(({key, image, imageLeft}) => {
//           const urlForButton = (() => {
//             switch (key) {
//               case "tonstudio":
//                 return PATHS.servicesTonStudio;
//               case "videoproduktion":
//                 return PATHS.servicesVideoProduction;
//               case "digitalWeb":
//                 return PATHS.servicesDigitalWeb;
//               case "songwriting":
//                 return PATHS.servicesSongWriting;
//               case "buchungEvents":
//                 return PATHS.servicesBookingEvents;
//               case "releaseDistribution":
//                 return PATHS.servicesReleaseDistribution;
//               default:
//                 return PATHS.services;
//             }
//           })();

//           const rawLinks =
//             (translate(`services.${key}.links`, {returnObjects: true}) as
//               | string[]
//               | { label: string; url: string }[]) || [];

//           const processedLinks = rawLinks.map((item) => {
//             const label = typeof item === "string" ? item : item.label;
//             const url = (() => {
//               switch (key) {
//                 case "tonstudio":
//                   return PATHS.servicesTonStudio;
//                 case "videoproduktion":
//                   return PATHS.servicesVideoProduction;
//                 case "digitalWeb":
//                   return PATHS.servicesDigitalWeb;
//                 case "songwriting":
//                   return PATHS.servicesSongWriting;
//                 case "buchungEvents":
//                   return PATHS.servicesBookingEvents;
//                 case "releaseDistribution":
//                   return PATHS.servicesReleaseDistribution;
//                 default:
//                   return PATHS.services;
//               }
//             })();

//             return {label, url};
//           });

//           return (
//             <ServiceCard
//               key={key}
//               title={translate(`services.${key}.title`)}
//               description={translate(`services.${key}.description`)}
//               links={processedLinks}
//               image={image}
//               imageLeft={imageLeft}
//               buttonUrl={urlForButton}
//             />
//           );
//         })}
//       </section>
//     </main>
//   );
// }
