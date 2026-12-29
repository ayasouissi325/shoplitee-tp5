import { useId } from "react";
import styles from "./Field.module.css";

export default function Input({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  className = "",
  ...rest
}) {
  const autoId = useId();
  const id = rest.id ?? autoId;
  const errorId = `${id}-error`;

  return (
    <div className={`${styles.field} ${className}`}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${styles.input} ${error ? styles.hasError : ""}`}
        {...rest}
      />
      {error && (
        <span id={errorId} className={styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
