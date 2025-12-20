import React from "react";
import {StarRating} from "src/components/feedback/StarRating";
import {FeedbackItem} from "src/components/feedback/Types";
import styles from "src/components/feedback/FeedbackCard.module.scss";

interface FeedbackCardProps {
    feedback: FeedbackItem;
}

export function FeedbackCard({feedback}: FeedbackCardProps) {
  return (

    <div className={styles.card}>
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
      <p className={styles.commentText}>
        "
        {feedback.text}
        "
      </p>
    </div>
  );
}
