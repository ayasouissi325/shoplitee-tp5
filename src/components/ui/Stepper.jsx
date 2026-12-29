import { CheckIcon } from "./Icons";
import styles from "./Stepper.module.css";

export default function Stepper({ etapes = [], etapeCourante = 0 }) {
  return (
    <ol className={styles.stepper} aria-label="Étapes de commande">
      {etapes.map((label, idx) => {
        const estTerminee = idx < etapeCourante;
        const estActive = idx === etapeCourante;
        return (
          <li
            key={label}
            className={`${styles.step} ${estActive ? styles.active : ""} ${
              estTerminee ? styles.done : ""
            }`}
            aria-current={estActive ? "step" : undefined}
          >
            <span className={styles.circle}>
              {estTerminee ? <CheckIcon size={14} /> : idx + 1}
            </span>
            <span className={styles.label}>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
