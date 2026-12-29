import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { SearchIcon } from "../ui/Icons";
import styles from "./Layout.module.css";

export default function SearchBar({ mobile = false, onSubmitDone }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [terme, setTerme] = useState(searchParams.get("q") ?? "");

  useEffect(() => {
    setTerme(searchParams.get("q") ?? "");
  }, [searchParams]);

  function handleSubmit(e) {
    e.preventDefault();
    const q = terme.trim();
    const target = q ? `/produits?q=${encodeURIComponent(q)}` : "/produits";
    navigate(target);
    onSubmitDone?.();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={mobile ? styles.mobileSearchForm : styles.searchForm}
      role="search"
      aria-label="Rechercher un produit"
    >
      <input
        type="search"
        value={terme}
        onChange={(e) => setTerme(e.target.value)}
        placeholder="Rechercher un produit…"
        aria-label="Rechercher un produit"
        className={styles.searchInput}
      />
      <button type="submit" className={styles.searchBtn} aria-label="Lancer la recherche">
        <SearchIcon size={18} />
      </button>
    </form>
  );
}
