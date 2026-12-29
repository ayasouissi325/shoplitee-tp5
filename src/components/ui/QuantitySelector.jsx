import { MinusIcon, PlusIcon } from "./Icons";
import styles from "./QuantitySelector.module.css";

export default function QuantitySelector({
  value = 1,
  min = 1,
  max = 99,
  onChange,
  onDecrementAtMin,
  disabled = false,
  size = "md",
}) {
  function handleDecrement() {
    if (disabled) return;
    if (value <= min) {
      if (onDecrementAtMin) onDecrementAtMin();
      return;
    }
    onChange(Math.max(min, value - 1));
  }

  function handleIncrement() {
    if (disabled || value >= max) return;
    onChange(Math.min(max, value + 1));
  }

  const decrementDisabled = disabled || (value <= min && !onDecrementAtMin);
  const incrementDisabled = disabled || value >= max;

  return (
    <div
      className={`${styles.wrapper} ${size === "sm" ? styles.sm : ""}`}
      role="group"
      aria-label="Sélecteur de quantité"
    >
      <button
        type="button"
        className={styles.btn}
        onClick={handleDecrement}
        disabled={decrementDisabled}
        aria-label="Diminuer la quantité"
      >
        <MinusIcon size={14} />
      </button>
      <span className={styles.value} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={styles.btn}
        onClick={handleIncrement}
        disabled={incrementDisabled}
        aria-label="Augmenter la quantité"
      >
        <PlusIcon size={14} />
      </button>
    </div>
  );
}
