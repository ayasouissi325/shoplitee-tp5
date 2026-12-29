import { useId } from "react";
import styles from "./Field.module.css";

export default function Select({
  label,
  name,
  options = [],
  value,
  onChange,
  error,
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
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${styles.select} ${error ? styles.hasError : ""}`}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <span id={errorId} className={styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
