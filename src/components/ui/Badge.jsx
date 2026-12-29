import styles from "./Badge.module.css";

export default function Badge({ children, color = "primary", className = "" }) {
  return (
    <span className={`${styles.badge} ${styles[color] ?? styles.primary} ${className}`}>
      {children}
    </span>
  );
}
