import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchProduitParId,
  reinitialiserProduitActuel,
} from "../features/products/productsSlice";
import ProductGallery from "../features/products/ProductGallery";
import ProductInfo from "../features/products/ProductInfo";
import RelatedProducts from "../features/products/RelatedProducts";
import { Button, EmptyState, ErrorMessage, Spinner } from "../components/ui";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const {
    produitActuel,
    produitActuelStatut,
    produitActuelErreur,
    categories,
  } = useSelector((state) => state.products);

  usePageTitle(produitActuel?.titre ?? "Fiche produit");

  useEffect(() => {
    const promesse = dispatch(fetchProduitParId(id));
    return () => {
      promesse.abort();
      dispatch(reinitialiserProduitActuel());
    };
  }, [dispatch, id]);

  if (produitActuelStatut === "loading" || produitActuelStatut === "idle") {
    return (
      <div className="container">
        <Spinner center taille="lg" />
      </div>
    );
  }

  if (produitActuelStatut === "failed") {
    if (produitActuelErreur === "Produit introuvable") {
      return (
        <div className="container">
          <EmptyState
            titre="Produit introuvable"
            message="Le produit que vous recherchez n'existe pas ou a été retiré de la boutique."
            action={
              <Link to="/produits" style={{ textDecoration: "none" }}>
                <Button>Retour au catalogue</Button>
              </Link>
            }
          />
        </div>
      );
    }
    return (
      <div className="container">
        <ErrorMessage
          message={produitActuelErreur}
          onRetry={() => dispatch(fetchProduitParId(id))}
        />
      </div>
    );
  }

  if (!produitActuel) return null;

  const categorie = categories.find((c) => c.id === produitActuel.categoryId);

  return (
    <div className="container">
      <nav className={styles.breadcrumb} aria-label="Fil d'Ariane">
        <Link to="/">Accueil</Link>
        <span>/</span>
        {categorie ? (
          <Link to={`/produits?cat=${categorie.id}`}>{categorie.nom}</Link>
        ) : (
          <Link to="/produits">Produits</Link>
        )}
        <span>/</span>
        <span>{produitActuel.titre}</span>
      </nav>

      <div className={styles.productLayout}>
        <ProductGallery
          images={produitActuel.images}
          titre={produitActuel.titre}
        />
        <ProductInfo produit={produitActuel} />
      </div>

      <RelatedProducts
        categoryId={produitActuel.categoryId}
        exclureId={produitActuel.id}
      />
    </div>
  );
}
