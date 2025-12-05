import React, {useMemo, useState} from "react";
import ArrowLeftIcon from "src/assets/icons/HomeFeedbackLeft.svg";
import ArrowRightIcon from "src/assets/icons/HomeFeedbackRight.svg";
import {FeedbackCard} from "src/components/feedback/FeedbackCard";
import {allFeedbacks} from "src/components/feedback/MockData";
import {FeedbackItem} from "src/components/feedback/Types";
import styles from "src/components/feedback/Feedback.module.scss";

const PERCENT_CONVERSION_FACTOR = 100;
const typedFeedbacks: FeedbackItem[] = allFeedbacks as FeedbackItem[];

const getRunnerPosition = (currentIndex: number, total: number): number => {
  if (total <= 1) {
    return 0;
  }

  return (currentIndex / (total - 1)) * PERCENT_CONVERSION_FACTOR;
};

export function Feedback() {
  const [startIndex, setStartIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(0);
  const itemsToShow = 3;
  const totalFeedbacks = typedFeedbacks.length;
  const SWIPE_THRESHOLD = 50;

  const displayedFeedbacks: FeedbackItem[] = useMemo(() => {
    const feedbacks: FeedbackItem[] = [];
    for (let i = 0; i < itemsToShow; i++) {
      const index = (startIndex + i) % totalFeedbacks;
      feedbacks.push(typedFeedbacks[index]);
    }

    return feedbacks;
  }, [startIndex, totalFeedbacks, itemsToShow]);

  const handleNext = () => {
    setStartIndex((prevIndex) => (prevIndex + 1) % totalFeedbacks);
  };

  const handlePrev = () => {
    setStartIndex((prevIndex) => {
      return (prevIndex - 1 + totalFeedbacks) % totalFeedbacks;
    });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === 0) {
      return;
    }

    const touchEndX = e.changedTouches[0].clientX;
    const deltaX = touchStartX - touchEndX;

    if (deltaX > SWIPE_THRESHOLD) {
      // Свайп влево (Next)
      handleNext();
    } else if (deltaX < -SWIPE_THRESHOLD) {
      // Свайп вправо (Prev)
      handlePrev();
    }

    setTouchStartX(0);
  };

  if (totalFeedbacks === 0) {
    return (
      <div>
        no feedbacks
      </div>
    );
  }

  const currentIndicatorIndex = startIndex;

  const runnerPosition = getRunnerPosition(currentIndicatorIndex, totalFeedbacks);

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const trackWidth = rect.width;

    const newIndex = Math.round((clickX / trackWidth) * (totalFeedbacks - 1));

    if (newIndex >= 0 && newIndex < totalFeedbacks) {
      setStartIndex(newIndex);
    }
  };

  return (
    <div className={styles.feedbackSection}>

      <div
        className={styles.feedbackGrid}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {displayedFeedbacks.map(feedback => (
          <FeedbackCard
            key={feedback.id}
            feedback={feedback}
          />
        ))}
      </div>

      <div className={styles.sliderControls}>

        <button
          className={styles.scrollButton}
          onClick={handlePrev}
        >
          <img
            src={ArrowLeftIcon}
            alt="Previous"
            className={styles.arrowIcon}
          />
        </button>

        <div className={styles.sliderContainer}>
          <div
            className={styles.track}
            onClick={handleTrackClick}
          >
            <div
              className={styles.runner}
              style={{
                left: `${runnerPosition}%`,
                transform: "translateX(-50%) translateY(-50%)",
              }}
            />
          </div>
        </div>

        <button
          className={styles.scrollButton}
          onClick={handleNext}
        >
          <img
            src={ArrowRightIcon}
            alt="Next"
            className={styles.arrowIcon}
          />
        </button>

      </div>
    </div>
  );
}
