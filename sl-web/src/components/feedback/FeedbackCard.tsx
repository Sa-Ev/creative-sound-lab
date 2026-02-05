import React, {useState} from "react";
import {useTranslation} from "react-i18next"; // Импортируем хук
import {StarRating} from "src/components/feedback/StarRating";
import {FeedbackItem} from "src/components/feedback/Types";
import styles from "src/components/feedback/FeedbackCard.module.scss";

interface FeedbackCardProps {
  feedback: FeedbackItem;
}

export function FeedbackCard({feedback}: FeedbackCardProps) {
  const {t} = useTranslation("home");
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`${styles.card} ${isExpanded ? styles.cardExpanded : ""}`}>
      <div className={styles.header}>
        <div className={styles.photoWrapper}>
          <img
            src={feedback.photoUrl}
            alt={feedback.authorName}
            className={styles.authorPhoto}
          />
        </div>
      </div>

      <div className={styles.authorInfo}>
        <h4 className={styles.authorName}>
          {feedback.authorName}
        </h4>
        <p className={styles.authorTitle}>
          {feedback.authorTitle}
        </p>
      </div>

      <div className={styles.ratingWrapper}>
        <StarRating rating={feedback.rating} />
      </div>

      <div className={styles.commentContainer}>
        <p className={`${styles.commentText} ${isExpanded ? styles.commentExpanded : ""}`}>
          "
          {feedback.text}
          "
        </p>
        {!isExpanded && (
          <button
            className={styles.readMoreBtn}
            onClick={() => setIsExpanded(true)}
          >
            {t("read_more")}
          </button>
        )}
        {isExpanded && (
          <button
            className={styles.readLessBtn}
            onClick={() => setIsExpanded(false)}
          >
            {t("read_less")}
          </button>
        )}
      </div>
    </div>
  );
}
