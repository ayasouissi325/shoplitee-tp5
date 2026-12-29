import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchTousProduits,
  supprimerProduit,
} from "../../features/products/productsSlice";
import { afficherToast } from "../../features/ui/uiSlice";
import AdminNav from "../../features/admin/AdminNav";
import ProductTable from "../../features/admin/ProductTable";
import { Button, ConfirmDialog, ErrorMessage, Spinner } from "../../components/ui";
import { usePageTitle } from "../../utils/usePageTitle";

export default function AdminProductsPage() {
  usePageTitle("Gestion des produits (admin)");
  const dispatch = useDispatch();
  const { tous, tousStatut, tousErreur, categories } = useSelector(
    (state) => state.products
  );
  const [aSupprimer, setASupprimer] = useState(null);
  const [suppressionEnCours, setSuppressionEnCours] = useState(false);

  useEffect(() => {
    dispatch(fetchTousProduits());
  }, [dispatch]);

  async function confirmerSuppression() {
    if (!aSupprimer) return;
    setSuppressionEnCours(true);
    const action = await dispatch(supprimerProduit(aSupprimer.id));
    setSuppressionEnCours(false);
    if (supprimerProduit.fulfilled.match(action)) {
      dispatch(
        afficherToast({
          type: "succes",
          message: `« ${aSupprimer.titre} » supprimé.`,
        })
      );
    } else {
      dispatch(
        afficherToast({
          type: "erreur",
          message: "Impossible de supprimer le produit.",
        })
      );
    }
    setASupprimer(null);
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
          marginBottom: "var(--space-4)",
        }}
      >
        <h1>Gestion des produits</h1>
        <Link to="/admin/produits/nouveau" style={{ textDecoration: "none" }}>
          <Button>+ Ajouter un produit</Button>
        </Link>
      </div>

      <AdminNav />

      {tousStatut === "loading" && <Spinner center taille="lg" />}
      {tousStatut === "failed" && (
        <ErrorMessage
          message={tousErreur}
          onRetry={() => dispatch(fetchTousProduits())}
        />
      )}
      {tousStatut === "succeeded" && (
        <ProductTable
          produits={tous}
          categories={categories}
          onSupprimer={(p) => setASupprimer(p)}
        />
      )}

      <ConfirmDialog
        ouverte={Boolean(aSupprimer)}
        titre="Supprimer le produit"
        message={
          aSupprimer
            ? `Voulez-vous vraiment supprimer « ${aSupprimer.titre} » ? Cette action est irréversible.`
            : ""
        }
        labelConfirmer="Supprimer"
        loading={suppressionEnCours}
        onConfirmer={confirmerSuppression}
        onAnnuler={() => setASupprimer(null)}
      />
    </div>
  );
}
