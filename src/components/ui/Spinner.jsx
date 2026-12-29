import styles from "./Feedback.module.css";

export default function Spinner({ taille = "md", center = false }) {
  const el = (
    <span
      className={`${styles.spinner} ${styles[taille] ?? styles.md}`}
      role="status"
      aria-label="Chargement en cours"
    />
  );

  if (center) {
    return <div className={styles.spinnerCenter}>{el}</div>;
  }
  return el;
}
