import React, {memo, useMemo} from "react";
import styles from "src/components/feedback/StarRating.module.scss";

interface StarRatingProps {
  rating: number;
}
const one = 1;
const StarRatingComponent = ({rating}: StarRatingProps) => {
  const totalStars = 5;

  const stars = useMemo(() => {
    const starElements = [];
    for (let i = 1; i <= totalStars; i++) {
      const isFilled = i <= rating;
      starElements.push(
        <span
          key={i}
          className={styles.star}
          style={{color: isFilled ? "#FFC107" : "#E4E5E9"}}
          aria-hidden="true"
        >
          ★
        </span>,
      );
    }

    return starElements;
  }, [rating]);

  const formattedRating = rating.toFixed(one).replace(".", ",");

  return (
    <div
      className={styles.ratingContainer}
      role="img"
      aria-label={`Рейтинг: ${formattedRating} из ${totalStars} звезд`}
    >
      {stars}
    </div>
  );
};

export const StarRating = memo(StarRatingComponent);
