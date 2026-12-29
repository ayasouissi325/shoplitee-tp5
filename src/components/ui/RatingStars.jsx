import { useId } from "react";
import styles from "./RatingStars.module.css";

function StarSvg({ type, idPrefix, index }) {
  const gradId = `${idPrefix}-half-${index}`;
  if (type === "full") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    );
  }
  if (type === "half") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <defs>
          <linearGradient id={gradId}>
            <stop offset="50%" stopColor="currentColor" />
            <stop offset="50%" stopColor="transparent" stopOpacity="1" />
          </linearGradient>
        </defs>
        <polygon
          fill={`url(#${gradId})`}
          points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
        />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.45" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export default function RatingStars({ note = 0, nbAvis, showValue = false }) {
  const idPrefix = useId();
  const safeNote = Math.max(0, Math.min(5, Number(note) || 0));
  const fullCount = Math.floor(safeNote);
  const hasHalf = safeNote - fullCount >= 0.25 && safeNote - fullCount < 0.75;
  const roundedFull = safeNote - fullCount >= 0.75 ? fullCount + 1 : fullCount;

  const stars = Array.from({ length: 5 }, (_, idx) => {
    if (idx < roundedFull) return "full";
    if (idx === roundedFull && hasHalf) return "half";
    return "empty";
  });

  return (
    <div
      className={styles.wrapper}
      aria-label={`Note ${safeNote.toFixed(1).replace(".", ",")} sur 5${
        nbAvis !== undefined ? `, ${nbAvis} avis` : ""
      }`}
    >
      <span className={styles.stars}>
        {stars.map((type, idx) => (
          <StarSvg key={idx} type={type} idPrefix={idPrefix} index={idx} />
        ))}
      </span>
      {showValue && (
        <span className={styles.value}>{safeNote.toFixed(1).replace(".", ",")}</span>
      )}
      {nbAvis !== undefined && <span className={styles.count}>({nbAvis})</span>}
    </div>
  );
}
