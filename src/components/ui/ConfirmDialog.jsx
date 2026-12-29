import Modal from "./Modal";
import Button from "./Button";
import styles from "./Modal.module.css";

export default function ConfirmDialog({
  ouverte,
  titre = "Confirmation",
  message,
  onConfirmer,
  onAnnuler,
  labelConfirmer = "Confirmer",
  labelAnnuler = "Annuler",
  variant = "danger",
  loading = false,
}) {
  return (
    <Modal ouverte={ouverte} titre={titre} onFermer={onAnnuler}>
      <p style={{ color: "var(--color-text-secondary)", lineHeight: 1.6 }}>
        {message}
      </p>
      <div className={styles.actions}>
        <Button variant="ghost" onClick={onAnnuler} disabled={loading}>
          {labelAnnuler}
        </Button>
        <Button variant={variant} onClick={onConfirmer} loading={loading}>
          {labelConfirmer}
        </Button>
      </div>
    </Modal>
  );
}
