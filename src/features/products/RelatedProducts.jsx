import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProduitsSimilaires } from "./productsSlice";
import ProductGrid from "./ProductGrid";
import styles from "./Products.module.css";

export default function RelatedProducts({ categoryId, exclureId }) {
  const dispatch = useDispatch();
  const { similaires, similairesStatut } = useSelector((state) => state.products);

  useEffect(() => {
    if (categoryId) {
      dispatch(fetchProduitsSimilaires({ categoryId, exclureId }));
    }
  }, [dispatch, categoryId, exclureId]);

  if (similairesStatut === "succeeded" && similaires.length === 0) return null;

  return (
    <section className={styles.relatedSection}>
      <h2>Produits similaires</h2>
      <ProductGrid
        produits={similaires}
        chargement={similairesStatut === "loading"}
        skeletonCount={4}
      />
    </section>
  );
}
