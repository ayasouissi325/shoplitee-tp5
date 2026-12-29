import styles from "./Button.module.css";

export default function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  fullWidth = false,
  type = "button",
  onClick,
  className = "",
  children,
  ...rest
}) {
  const classes = [
    styles.btn,
    styles[variant] ?? styles.primary,
    styles[size] ?? styles.md,
    fullWidth ? styles.fullWidth : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      onClick={onClick}
      {...rest}
    >
      {loading && <span className={styles.btnSpinner} aria-hidden="true" />}
      {children}
    </button>
  );
}
