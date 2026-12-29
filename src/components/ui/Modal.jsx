import { useEffect, useRef } from "react";
import { CloseIcon } from "./Icons";
import styles from "./Modal.module.css";

export default function Modal({ ouverte, titre, onFermer, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!ouverte) return undefined;
    const precedent = document.activeElement;
    dialogRef.current?.focus();

    function handleKeyDown(e) {
      if (e.key === "Escape") onFermer?.();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      precedent?.focus?.();
    };
  }, [ouverte, onFermer]);

  if (!ouverte) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) onFermer?.();
      }}
    >
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-label={titre}
        tabIndex={-1}
      >
        <div className={styles.header}>
          <h2 className={styles.title}>{titre}</h2>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onFermer}
            aria-label="Fermer la fenêtre"
          >
            <CloseIcon size={18} />
          </button>
        </div>
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  );
}
