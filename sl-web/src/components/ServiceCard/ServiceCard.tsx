import React from "react";
import {Link} from "react-router-dom";
import styles from "src/components/serviceCard/ServiceCard.module.scss";

type ServiceCardProps = {
  title: string;
  description: string;
  link: string;
};

export function ServiceCard({title, description, link}: ServiceCardProps) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>
        {title}
      </h3>
      <p className={styles.description}>
        {description}
      </p>
      <Link
        to={link}
        className={styles.link}
      >
        Mehr erfahren
      </Link>
    </div>
  );
}
