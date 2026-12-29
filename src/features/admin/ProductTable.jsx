import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Button, Input, Price } from "../../components/ui";
import styles from "./Admin.module.css";

export default function ProductTable({ produits = [], categories = [], onSupprimer }) {
  const [recherche, setRecherche] = useState("");
  const [triChamp, setTriChamp] = useState("id");
  const [triOrdre, setTriOrdre] = useState("desc");

  function changerTri(champ) {
    if (triChamp === champ) {
      setTriOrdre((o) => (o === "asc" ? "desc" : "asc"));
    } else {
      setTriChamp(champ);
      setTriOrdre("asc");
    }
  }

  const catMap = useMemo(() => {
    const map = {};
    categories.forEach((c) => {
      map[c.id] = c.nom;
    });
    return map;
  }, [categories]);

  const filtres = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    const liste = q
      ? produits.filter((p) => p.titre.toLowerCase().includes(q))
      : produits;

    return [...liste].sort((a, b) => {
      let va = a[triChamp];
      let vb = b[triChamp];
      if (typeof va === "string") va = va.toLowerCase();
      if (typeof vb === "string") vb = vb.toLowerCase();
      if (va < vb) return triOrdre === "asc" ? -1 : 1;
      if (va > vb) return triOrdre === "asc" ? 1 : -1;
      return 0;
    });
  }, [produits, recherche, triChamp, triOrdre]);

  const fleche = (champ) =>
    triChamp === champ ? (triOrdre === "asc" ? "▲" : "▼") : "";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
      <div style={{ maxWidth: "360px" }}>
        <Input
          placeholder="Rechercher un produit…"
          aria-label="Rechercher un produit dans le tableau"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>
                <button type="button" className={styles.sortBtn} onClick={() => changerTri("id")}>
                  ID {fleche("id")}
                </button>
              </th>
              <th>
                <button type="button" className={styles.sortBtn} onClick={() => changerTri("titre")}>
                  Titre {fleche("titre")}
                </button>
              </th>
              <th>Catégorie</th>
              <th>
                <button type="button" className={styles.sortBtn} onClick={() => changerTri("prix")}>
                  Prix {fleche("prix")}
                </button>
              </th>
              <th>
                <button type="button" className={styles.sortBtn} onClick={() => changerTri("stock")}>
                  Stock {fleche("stock")}
                </button>
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtres.map((p) => (
              <tr key={p.id}>
                <td>#{p.id}</td>
                <td>
                  <strong>{p.titre}</strong>
                </td>
                <td>{catMap[p.categoryId] ?? "—"}</td>
                <td>
                  <Price centimes={p.prix} size="sm" />
                </td>
                <td>
                  <span className={p.stock < 5 ? styles.stockLow : ""}>
                    {p.stock}
                  </span>
                </td>
                <td>
                  <div className={styles.actionsCell}>
                    <Link to={`/admin/produits/${p.id}`}>
                      <Button size="sm" variant="secondary">
                        Modifier
                      </Button>
                    </Link>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => onSupprimer(p)}
                    >
                      Supprimer
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {filtres.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", color: "var(--color-text-secondary)", padding: "var(--space-6)" }}>
                  Aucun produit trouvé.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
