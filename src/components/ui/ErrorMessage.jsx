import { AlertIcon } from "./Icons";
import Button from "./Button";
import styles from "./Feedback.module.css";

export default function ErrorMessage({
  titre = "Une erreur est survenue",
  message,
  onRetry,
}) {
  return (
    <div className={`${styles.stateBox} ${styles.errorBox}`} role="alert">
      <div className={`${styles.stateIcon} ${styles.errorIcon}`}>
        <AlertIcon size={24} />
      </div>
      <h2 className={styles.stateTitle}>{titre}</h2>
      {message && <p className={styles.stateMessage}>{message}</p>}
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Réessayer
        </Button>
      )}
    </div>
  );
}
