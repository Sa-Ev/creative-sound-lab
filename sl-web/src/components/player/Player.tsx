import ReactH5AudioPlayer from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";
import styles from "src/components/player/Player.module.scss";

export function Player() {
  return (
    <div className={styles.container}>
      <ReactH5AudioPlayer
        className={styles.audio}
        src="/audio/sample.mp3"
        autoPlay={false}
        showJumpControls={false}
        customAdditionalControls={[]}
      />
    </div>
  );
}
