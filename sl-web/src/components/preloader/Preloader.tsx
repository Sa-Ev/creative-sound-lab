import styles from "src/components/preloader/Preloader.module.scss";

export function Preloader() {
  return (
    <div className={styles.overlay}>
      <div className={styles.spinner} />
    </div>
  );
}
