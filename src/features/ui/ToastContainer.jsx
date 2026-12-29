import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { supprimerToast } from "./uiSlice";
import { CloseIcon } from "../../components/ui/Icons";
import styles from "./ToastContainer.module.css";

function ToastItem({ toast }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(supprimerToast(toast.id));
    }, 3000);
    return () => clearTimeout(timer);
  }, [dispatch, toast.id]);

  return (
    <div
      className={`${styles.toast} ${styles[toast.type] ?? styles.info}`}
      role={toast.type === "erreur" ? "alert" : "status"}
    >
      <span>{toast.message}</span>
      <button
        type="button"
        className={styles.close}
        onClick={() => dispatch(supprimerToast(toast.id))}
        aria-label="Fermer la notification"
      >
        <CloseIcon size={14} />
      </button>
    </div>
  );
}

export default function ToastContainer() {
  const toasts = useSelector((state) => state.ui.toasts);
  if (toasts.length === 0) return null;

  return (
    <div className={styles.container} aria-live="polite">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  );
}
