
import styles from "src/components/header/Header.module.scss";

export function Header() {
  return (
    <header className={styles.container}>
      <div className={styles.logo}>
        Creative Sound Lab
      </div>
      <nav className={styles.nav} />
    </header>
  );
}
