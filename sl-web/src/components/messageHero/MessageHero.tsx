// Src/components/MessageHero/MessageHero.tsx

import React from "react";
import {AppRoute} from "src/components/constant/constant";
import {Link} from "src/components/link/link";
import styles from "src/components/messageHero/MessageHero.module.scss";

interface CtaButtonProps {
    to: AppRoute;
    text: string;
    isPrimary?: boolean;
}

interface MessageHeroProps {
    title: string;
    message: string;
    ctaButtons: CtaButtonProps[];
}

export const MessageHero: React.FC<MessageHeroProps> = ({title, message, ctaButtons}) => {
  return (
    <div className={styles.content}>
      <h1 className={styles.title}>
        {title}
      </h1>
      <p className={styles.message}>
        {message}
      </p>

      <div className={styles.cta}>
        {ctaButtons.map((button, index) => (
          <Link
            key={index}
            to={button.to}
            className={styles.button}
          >
            {button.text}
          </Link>
        ))}
      </div>
    </div>
  );
};
