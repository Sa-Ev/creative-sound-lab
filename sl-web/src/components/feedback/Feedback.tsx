import React, {useCallback, useMemo, useState} from "react";
import ArrowLeftIcon from "src/assets/icons/HomeFeedbackLeft.svg";
import ArrowRightIcon from "src/assets/icons/HomeFeedbackRight.svg";
import {FeedbackCard} from "src/components/feedback/FeedbackCard";
import {allFeedbacks} from "src/components/feedback/MockData";
import {FeedbackItem} from "src/components/feedback/Types";
import styles from "src/components/feedback/Feedback.module.scss";

const PERCENT_CONVERSION_FACTOR = 100;
const MINIMUM_DISPLAY_COUNT = 1;
const DEFAULT_ITEMS_TO_SHOW = 3;
const SWIPE_THRESHOLD_PIXELS = 50;
const INITIAL_INDEX = 0;

type TouchPosition = number | null;

const typedFeedbacks: FeedbackItem[] = allFeedbacks as FeedbackItem[];

const getRunnerPosition = (currentIndex: number, total: number): number => {
  if (total <= MINIMUM_DISPLAY_COUNT) {
    return 0;
  }

  return (currentIndex / (total - MINIMUM_DISPLAY_COUNT)) * PERCENT_CONVERSION_FACTOR;
};

export function Feedback() {
  const [startIndex, setStartIndex] = useState(INITIAL_INDEX);
  const [touchStartX, setTouchStartX] = useState<TouchPosition>(null);
  const itemsToShow = DEFAULT_ITEMS_TO_SHOW;
  const totalFeedbacks = typedFeedbacks.length;

  const displayedFeedbacks = useMemo(() => {
    const slicedFeedbacks = [];
    for (let i = INITIAL_INDEX; i < itemsToShow; i++) {
      const index = (startIndex + i) % totalFeedbacks;
      slicedFeedbacks.push(typedFeedbacks[index]);
    }

    return slicedFeedbacks;
  }, [startIndex, totalFeedbacks, itemsToShow]);

  const handleNext = useCallback((): void => {
    setStartIndex((prevIndex) => (prevIndex + MINIMUM_DISPLAY_COUNT) % totalFeedbacks);
  }, [totalFeedbacks]);

  const handlePrev = useCallback((): void => {
    setStartIndex((prevIndex) => {
      return (prevIndex - MINIMUM_DISPLAY_COUNT + totalFeedbacks) % totalFeedbacks;
    });
  }, [totalFeedbacks]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>): void => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>): void => {
    if (touchStartX === null) {
      return;
    }

    const touchEndX = e.changedTouches[0].clientX;
    const deltaX = touchStartX - touchEndX;

    if (deltaX > SWIPE_THRESHOLD_PIXELS) {
      handleNext();
    } else if (deltaX < -SWIPE_THRESHOLD_PIXELS) {
      handlePrev();
    }

    setTouchStartX(null);
  };

  if (totalFeedbacks === INITIAL_INDEX) {
    return (
      <div>
        no feedbacks
      </div>
    );
  }

  const currentIndicatorIndex = startIndex;

  const runnerPosition = getRunnerPosition(currentIndicatorIndex, totalFeedbacks);

  const handleTrackClick = useCallback((e: React.MouseEvent<HTMLDivElement>): void => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const trackWidth = rect.width;

    const newIndex = Math.round((clickX / trackWidth) * (totalFeedbacks - MINIMUM_DISPLAY_COUNT));

    if (newIndex >= INITIAL_INDEX && newIndex < totalFeedbacks) {
      setStartIndex(newIndex);
    }
  }, [totalFeedbacks]);

  return (
    <div className={styles.feedbackSection}>

      <div
        className={styles.feedbackGrid}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {displayedFeedbacks.map((feedback: FeedbackItem) => (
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
          aria-label="Show previous feedback"
          type="button"
        >
          <img
            src={ArrowLeftIcon}
            alt="Row left"
            className={styles.arrowIcon}
          />
        </button>

        <div className={styles.sliderContainer}>
          <div
            className={styles.track}
            onClick={handleTrackClick}
            role="slider"
            aria-valuenow={currentIndicatorIndex}
            aria-valuemin={INITIAL_INDEX}
            aria-valuemax={totalFeedbacks - MINIMUM_DISPLAY_COUNT}
            aria-label="Navigate through feedbacks"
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
          aria-label="Show next feedback"
          type="button"
        >
          <img
            src={ArrowRightIcon}
            alt="Row right"
            className={styles.arrowIcon}
          />
        </button>
      </div>
    </div>
  );
}

/// import React, {useCallback, useLayoutEffect, useMemo, useRef, useState} from "react";
// import ArrowLeftIcon from "src/assets/icons/HomeFeedbackLeft.svg";
// import ArrowRightIcon from "src/assets/icons/HomeFeedbackRight.svg";
// import {FeedbackCard} from "src/components/feedback/FeedbackCard";
// import {allFeedbacks} from "src/components/feedback/MockData";
// import {FeedbackItem} from "src/components/feedback/Types";
// import styles from "src/components/feedback/Feedback.module.scss";

// const PERCENT_CONVERSION_FACTOR = 100;
// const MINIMUM_DISPLAY_COUNT = 1;
// const DEFAULT_ITEMS_TO_SHOW = 3;
// const SWIPE_THRESHOLD_PIXELS = 50;
// const INITIAL_INDEX = 0;

// type TouchPosition = number | null;

// const typedFeedbacks: FeedbackItem[] = allFeedbacks as FeedbackItem[];
// const getRunnerPosition = (currentIndex: number, total: number): number => {
//   if (total <= MINIMUM_DISPLAY_COUNT) {
//     return 0;
//   }

//   return (currentIndex / (total - MINIMUM_DISPLAY_COUNT)) * PERCENT_CONVERSION_FACTOR;
// };

// export function Feedback() {
//   const [startIndex, setStartIndex] = useState(INITIAL_INDEX);
//   const [touchStartX, setTouchStartX] = useState<TouchPosition>(null);
//   const [maxAuthorInfoHeight, setMaxAuthorInfoHeight] = useState<number | undefined>(undefined);
//   const authorInfoRefs = useRef<(HTMLDivElement | null)[]>([]);
//   const itemsToShow = DEFAULT_ITEMS_TO_SHOW;
//   const totalFeedbacks = typedFeedbacks.length;

//   const displayedFeedbacks = useMemo(() => {
//     const slicedFeedbacks = [];
//     for (let i = INITIAL_INDEX; i < itemsToShow; i++) {
//       const index = (startIndex + i) % totalFeedbacks;
//       slicedFeedbacks.push(typedFeedbacks[index]);
//     }

//     return slicedFeedbacks;
//   }, [startIndex, totalFeedbacks, itemsToShow]);

//   useLayoutEffect(() => {
//     const measure = () => {
//       const heights = authorInfoRefs.current
//         .filter((el): el is HTMLDivElement => el !== null)
//         .map((el) => el.getBoundingClientRect().height);

//       if (heights.length > 0) {
//         setMaxAuthorInfoHeight(Math.max(...heights));
//       }
//     };
//     measure();

//   }, [displayedFeedbacks]);

//   const handleNext = useCallback((): void => {
//     setStartIndex((prevIndex) => (prevIndex + MINIMUM_DISPLAY_COUNT) % totalFeedbacks);
//   }, [totalFeedbacks]);

//   const handlePrev = useCallback((): void => {
//     setStartIndex((prevIndex) => {
//       return (prevIndex - MINIMUM_DISPLAY_COUNT + totalFeedbacks) % totalFeedbacks;
//     });
//   }, [totalFeedbacks]);

//   const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>): void => {
//     setTouchStartX(e.touches[0].clientX);
//   };

//   const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>): void => {
//     if (touchStartX === null) {
//       return;
//     }

//     const touchEndX = e.changedTouches[0].clientX;
//     const deltaX = touchStartX - touchEndX;

//     if (deltaX > SWIPE_THRESHOLD_PIXELS) {
//       handleNext();
//     } else if (deltaX < -SWIPE_THRESHOLD_PIXELS) {
//       handlePrev();
//     }

//     setTouchStartX(null);
//   };

//   if (totalFeedbacks === INITIAL_INDEX) {
//     return (
//       <div>
//         no feedbacks
//       </div>
//     );
//   }
//   const currentIndicatorIndex = startIndex;
//   const runnerPosition = getRunnerPosition(currentIndicatorIndex, totalFeedbacks);
//   const handleTrackClick = useCallback((e: React.MouseEvent<HTMLDivElement>): void => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     const clickX = e.clientX - rect.left;
//     const trackWidth = rect.width;
//     const newIndex = Math.round((clickX / trackWidth) * (totalFeedbacks - MINIMUM_DISPLAY_COUNT));

//     if (newIndex >= INITIAL_INDEX && newIndex < totalFeedbacks) {
//       setStartIndex(newIndex);
//     }
//   }, [totalFeedbacks]);

//   return (
//     <div className={styles.feedbackSection}>

//       <div
//         className={styles.feedbackGrid}
//         onTouchStart={handleTouchStart}
//         onTouchEnd={handleTouchEnd}
//       >
//         {displayedFeedbacks.map((feedback: FeedbackItem, i: number) => (
//           <FeedbackCard
//             key={feedback.id}
//             feedback={feedback}
//             authorInfoHeight={maxAuthorInfoHeight}
//             authorInfoRef={(el: HTMLDivElement | null) => {
//               authorInfoRefs.current[i] = el;
//             }}
//           />
//         ))}

//         {/* {displayedFeedbacks.map((feedback: FeedbackItem) => (
//           <FeedbackCard
//             key={feedback.id}
//             feedback={feedback}
//             authorInfoHeight={maxAuthorInfoHeight}
//             authorInfoRef={(el) => {
//               authorInfoRefs.current[i] = el;
//             }}
//           />
//         ))} */}
//       </div>

//       <div className={styles.sliderControls}>

//         <button
//           className={styles.scrollButton}
//           onClick={handlePrev}
//           aria-label="Show previous feedback"
//           type="button"
//         >
//           <img
//             src={ArrowLeftIcon}
//             alt="Row left"
//             className={styles.arrowIcon}
//           />
//         </button>

//         <div className={styles.sliderContainer}>
//           <div
//             className={styles.track}
//             onClick={handleTrackClick}
//             role="slider"
//             aria-valuenow={currentIndicatorIndex}
//             aria-valuemin={INITIAL_INDEX}
//             aria-valuemax={totalFeedbacks - MINIMUM_DISPLAY_COUNT}
//             aria-label="Navigate through feedbacks"
//           >
//             <div
//               className={styles.runner}
//               style={{
//                 left: `${runnerPosition}%`,
//                 transform: "translateX(-50%) translateY(-50%)",
//               }}
//             />
//           </div>
//         </div>

//         <button
//           className={styles.scrollButton}
//           onClick={handleNext}
//           aria-label="Show next feedback"
//           type="button"
//         >
//           <img
//             src={ArrowRightIcon}
//             alt="Row right"
//             className={styles.arrowIcon}
//           />
//         </button>
//       </div>
//     </div>
//   );
// }
