import styles from "src/components/footer/Footer.module.scss";

export function Footer() {
  return (
    <footer className={styles.container}>
      <div className={styles.copy}>
        ©
        {new Date().getFullYear()}
        {" "}
        Creative Sound Lab
      </div>
    </footer>
  );
}
