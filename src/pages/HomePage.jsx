import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchProduitsAccueil } from "../features/products/productsSlice";
import ProductGrid from "../features/products/ProductGrid";
import { Button, ErrorMessage } from "../components/ui";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

export default function HomePage() {
  usePageTitle("Accueil");
  const dispatch = useDispatch();
  const { categories, mieuxNotes, nouveautes, accueilStatut, accueilErreur } =
    useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProduitsAccueil());
  }, [dispatch]);

  return (
    <div className="container">
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          L'artisanat marocain authentique, livré chez vous
        </h1>
        <p className={styles.heroText}>
          Découvrez les créations de notre coopérative : maroquinerie de Fès,
          céramique de Safi, textiles berbères et cosmétiques naturels à l'huile
          d'argan. Livraison offerte dès 500,00 MAD.
        </p>
        <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap" }}>
          <Link to="/produits" style={{ textDecoration: "none" }}>
            <Button size="lg">Explorer le catalogue</Button>
          </Link>
          <Link to="/produits?tri=nouveautes" style={{ textDecoration: "none" }}>
            <Button variant="secondary" size="lg">
              Voir les nouveautés
            </Button>
          </Link>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Nos catégories</h2>
        <div className={styles.categoryGrid}>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/produits?cat=${cat.id}`}
              className={styles.categoryCard}
            >
              {cat.nom}
            </Link>
          ))}
        </div>
      </section>

      {accueilStatut === "failed" ? (
        <ErrorMessage
          message={accueilErreur}
          onRetry={() => dispatch(fetchProduitsAccueil())}
        />
      ) : (
        <>
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2>Les mieux notés</h2>
              <Link to="/produits?tri=note_desc">Voir tout →</Link>
            </div>
            <ProductGrid
              produits={mieuxNotes}
              chargement={accueilStatut === "loading"}
              skeletonCount={8}
            />
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2>Nouveautés</h2>
              <Link to="/produits?tri=nouveautes">Voir tout →</Link>
            </div>
            <ProductGrid
              produits={nouveautes}
              chargement={accueilStatut === "loading"}
              skeletonCount={4}
            />
          </section>
        </>
      )}
    </div>
  );
}
