import styles from "./Feedback.module.css";

export default function Skeleton({
  lignes = 1,
  forme = "rect",
  hauteur = "16px",
  largeur = "100%",
}) {
  const radius =
    forme === "circle" ? "9999px" : forme === "card" ? "10px" : "6px";

  if (lignes === 1) {
    return (
      <div
        className={styles.skeleton}
        style={{ height: hauteur, width: largeur, borderRadius: radius }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div className={styles.skeletonStack} aria-hidden="true">
      {Array.from({ length: lignes }, (_, idx) => (
        <div
          key={idx}
          className={styles.skeleton}
          style={{
            height: hauteur,
            width: idx === lignes - 1 ? "75%" : largeur,
            borderRadius: radius,
          }}
        />
      ))}
    </div>
  );
}
