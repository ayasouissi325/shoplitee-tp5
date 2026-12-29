import ProductCard from "./ProductCard";
import { Skeleton } from "../../components/ui";
import styles from "./Products.module.css";

export default function ProductGrid({ produits = [], chargement = false, skeletonCount = 12 }) {
  if (chargement) {
    return (
      <div className={styles.grid} aria-busy="true" aria-label="Chargement des produits">
        {Array.from({ length: skeletonCount }, (_, idx) => (
          <div key={idx} className={styles.skeletonCard}>
            <Skeleton forme="card" hauteur="200px" />
            <Skeleton lignes={2} hauteur="14px" />
            <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
              <Skeleton largeur="80px" hauteur="20px" />
              <Skeleton largeur="70px" hauteur="32px" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {produits.map((produit) => (
        <ProductCard key={produit.id} produit={produit} />
      ))}
    </div>
  );
}
