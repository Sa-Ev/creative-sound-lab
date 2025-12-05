import React from "react";
import styles from "src/components/feedback/StarRating.module.scss";

export function StarRating({rating}: { rating: number }) {
  const totalStars = 5;
  const stars = [];

  for (let i = 1; i <= totalStars; i++) {
    stars.push(
      <span
        key={i}
        className={styles.star}
        style={{color: i <= rating ? "#FFC107" : "#E4E5E9"}}
      >
        ★
      </span>,
    );
  }

  return (
    <div className={styles.raitingContainer}>
      {stars}
    </div>
  );
}
