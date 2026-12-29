import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { selectFavoris } from "../features/favorites/favoritesSlice";
import { ajouterAuPanier } from "../features/cart/cartSlice";
import { afficherToast } from "../features/ui/uiSlice";
import ProductGrid from "../features/products/ProductGrid";
import { Button, EmptyState } from "../components/ui";
import { HeartIcon } from "../components/ui/Icons";
import { usePageTitle } from "../utils/usePageTitle";

export default function FavoritesPage() {
  usePageTitle("Mes favoris");
  const dispatch = useDispatch();
  const favoris = useSelector(selectFavoris);

  function toutAjouterAuPanier() {
    const enStock = favoris.filter((p) => p.stock > 0);
    enStock.forEach((produit) => {
      dispatch(ajouterAuPanier({ produit, quantite: 1 }));
    });
    if (enStock.length > 0) {
      dispatch(
        afficherToast({
          type: "succes",
          message: `${enStock.length} produit(s) en stock ajouté(s) au panier.`,
        })
      );
    } else {
      dispatch(
        afficherToast({
          type: "erreur",
          message: "Aucun de vos favoris n'est actuellement en stock.",
        })
      );
    }
  }

  return (
    <div className="container">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "var(--space-3)",
          flexWrap: "wrap",
          marginBottom: "var(--space-6)",
        }}
      >
        <h1>Mes favoris ({favoris.length})</h1>
        {favoris.length > 0 && (
          <Button onClick={toutAjouterAuPanier}>Tout ajouter au panier</Button>
        )}
      </div>

      {favoris.length === 0 ? (
        <EmptyState
          icone={<HeartIcon size={26} />}
          titre="Aucun favori pour le moment"
          message="Cliquez sur le cœur d'un produit pour le retrouver facilement ici."
          action={
            <Link to="/produits" style={{ textDecoration: "none" }}>
              <Button>Parcourir le catalogue</Button>
            </Link>
          }
        />
      ) : (
        <ProductGrid produits={favoris} />
      )}
    </div>
  );
}
