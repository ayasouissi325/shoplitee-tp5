import styles from "./Admin.module.css";

export default function StatCard({ titre, valeur, icone, alert = false }) {
  return (
    <div className={styles.statCard}>
      <div className={`${styles.statIcon} ${alert ? styles.statIconAlert : ""}`}>
        {icone}
      </div>
      <div>
        <div className={styles.statLabel}>{titre}</div>
        <div className={styles.statValue}>{valeur}</div>
      </div>
    </div>
  );
}
