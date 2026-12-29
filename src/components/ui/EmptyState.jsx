import { PackageIcon } from "./Icons";
import styles from "./Feedback.module.css";

export default function EmptyState({ titre, message, action, icone }) {
  return (
    <div className={styles.stateBox}>
      <div className={styles.stateIcon}>{icone ?? <PackageIcon size={24} />}</div>
      <h2 className={styles.stateTitle}>{titre}</h2>
      {message && <p className={styles.stateMessage}>{message}</p>}
      {action && <div>{action}</div>}
    </div>
  );
}
