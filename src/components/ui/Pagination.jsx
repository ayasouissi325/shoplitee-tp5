import { ChevronLeftIcon, ChevronRightIcon } from "./Icons";
import styles from "./Pagination.module.css";

export default function Pagination({ page = 1, totalPages = 1, onChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <button
        type="button"
        className={styles.pageBtn}
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        aria-label="Page précédente"
      >
        <ChevronLeftIcon size={16} />
      </button>

      {pages.map((num) => (
        <button
          key={num}
          type="button"
          className={`${styles.pageBtn} ${num === page ? styles.active : ""}`}
          onClick={() => onChange(num)}
          aria-current={num === page ? "page" : undefined}
        >
          {num}
        </button>
      ))}

      <button
        type="button"
        className={styles.pageBtn}
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        aria-label="Page suivante"
      >
        <ChevronRightIcon size={16} />
      </button>
    </nav>
  );
}
