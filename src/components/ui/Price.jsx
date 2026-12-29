import { formatPrix } from "../../utils/formatPrix";
import styles from "./Price.module.css";

export default function Price({
  centimes,
  barre = false,
  size = "md",
  className = "",
}) {
  const classes = [
    styles.price,
    styles[size] ?? styles.md,
    barre ? styles.barre : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <span className={classes}>{formatPrix(centimes)}</span>;
}
