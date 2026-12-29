import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { selectCategories } from "./productsSlice";
import { Button, Input } from "../../components/ui";
import styles from "./Products.module.css";

const NOTES_OPTIONS = [
  { value: "", label: "Toutes les notes" },
  { value: "4.5", label: "4,5 ★ et +" },
  { value: "4", label: "4 ★ et +" },
  { value: "3.5", label: "3,5 ★ et +" },
];

export default function ProductFilters({ onFilterApplied }) {
  const categories = useSelector(selectCategories);
  const [params, setParams] = useSearchParams();

  const catActuel = params.get("cat") ?? "";
  const prixMin = params.get("prixMin") ?? "";
  const prixMax = params.get("prixMax") ?? "";
  const noteMin = params.get("noteMin") ?? "";
  const enStock = params.get("enStock") === "1";

  function majParam(cle, valeur) {
    const next = new URLSearchParams(params);
    if (valeur === "" || valeur === false || valeur === null) {
      next.delete(cle);
    } else {
      next.set(cle, String(valeur));
    }
    // Changer un filtre ramène à la page 1 (SL-104)
    next.set("page", "1");
    setParams(next);
    onFilterApplied?.();
  }

  function reinitialiser() {
    const next = new URLSearchParams();
    setParams(next);
    onFilterApplied?.();
  }

  return (
    <aside className={styles.filtersPanel} aria-label="Filtres du catalogue">
      <h2 className={styles.filtersHeading}>Filtres</h2>

      {/* Catégorie */}
      <div className={styles.filterGroup}>
        <p className={styles.filterTitle}>Catégorie</p>
        <label className={styles.filterOption}>
          <input
            type="radio"
            name="categorie"
            checked={catActuel === ""}
            onChange={() => majParam("cat", "")}
          />
          <span>Toutes les catégories</span>
        </label>
        {categories.map((cat) => (
          <label key={cat.id} className={styles.filterOption}>
            <input
              type="radio"
              name="categorie"
              checked={catActuel === String(cat.id)}
              onChange={() => majParam("cat", cat.id)}
            />
            <span>{cat.nom}</span>
          </label>
        ))}
      </div>

      {/* Tranche de prix (MAD) */}
      <div className={styles.filterGroup}>
        <p className={styles.filterTitle}>Prix (MAD)</p>
        <div className={styles.priceInputs}>
          <Input
            type="number"
            min="0"
            placeholder="Min"
            aria-label="Prix minimum en MAD"
            value={prixMin}
            onChange={(e) => majParam("prixMin", e.target.value)}
          />
          <Input
            type="number"
            min="0"
            placeholder="Max"
            aria-label="Prix maximum en MAD"
            value={prixMax}
            onChange={(e) => majParam("prixMax", e.target.value)}
          />
        </div>
      </div>

      {/* Note minimale */}
      <div className={styles.filterGroup}>
        <p className={styles.filterTitle}>Note minimale</p>
        {NOTES_OPTIONS.map((opt) => (
          <label key={opt.value || "all"} className={styles.filterOption}>
            <input
              type="radio"
              name="noteMin"
              checked={noteMin === opt.value}
              onChange={() => majParam("noteMin", opt.value)}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>

      {/* Stock */}
      <div className={styles.filterGroup}>
        <label className={styles.filterOption}>
          <input
            type="checkbox"
            checked={enStock}
            onChange={(e) => majParam("enStock", e.target.checked ? "1" : "")}
          />
          <span>En stock uniquement</span>
        </label>
      </div>

      <Button variant="secondary" fullWidth onClick={reinitialiser}>
        Réinitialiser
      </Button>
    </aside>
  );
}
