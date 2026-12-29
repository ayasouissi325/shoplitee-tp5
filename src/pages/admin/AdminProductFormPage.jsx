import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  creerProduit,
  modifierProduit,
  fetchProduitParId,
  reinitialiserProduitActuel,
} from "../../features/products/productsSlice";
import { afficherToast } from "../../features/ui/uiSlice";
import AdminNav from "../../features/admin/AdminNav";
import ProductForm from "../../features/admin/ProductForm";
import { ErrorMessage, Spinner } from "../../components/ui";
import { usePageTitle } from "../../utils/usePageTitle";

export default function AdminProductFormPage() {
  const { id } = useParams();
  const estModification = Boolean(id);
  usePageTitle(estModification ? "Modifier un produit" : "Nouveau produit");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { categories, produitActuel, produitActuelStatut, produitActuelErreur } =
    useSelector((state) => state.products);
  const [envoiEnCours, setEnvoiEnCours] = useState(false);

  useEffect(() => {
    if (estModification) {
      const promesse = dispatch(fetchProduitParId(id));
      return () => {
        promesse.abort();
        dispatch(reinitialiserProduitActuel());
      };
    }
    return undefined;
  }, [dispatch, estModification, id]);

  async function handleSubmit(data) {
    setEnvoiEnCours(true);
    if (estModification) {
      const action = await dispatch(
        modifierProduit({ id: Number(id), modifications: data })
      );
      setEnvoiEnCours(false);
      if (modifierProduit.fulfilled.match(action)) {
        dispatch(
          afficherToast({ type: "succes", message: "Produit modifié avec succès." })
        );
        navigate("/admin/produits");
      }
    } else {
      const action = await dispatch(creerProduit(data));
      setEnvoiEnCours(false);
      if (creerProduit.fulfilled.match(action)) {
        dispatch(
          afficherToast({ type: "succes", message: "Nouveau produit créé." })
        );
        navigate("/admin/produits");
      }
    }
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: "var(--space-4)" }}>
        {estModification ? `Modifier le produit #${id}` : "Ajouter un produit"}
      </h1>
      <AdminNav />

      {estModification && produitActuelStatut === "loading" && <Spinner center />}
      {estModification && produitActuelStatut === "failed" && (
        <ErrorMessage
          message={produitActuelErreur}
          onRetry={() => dispatch(fetchProduitParId(id))}
        />
      )}
      {(!estModification || (produitActuelStatut === "succeeded" && produitActuel)) && (
        <ProductForm
          initial={estModification ? produitActuel : null}
          categories={categories}
          loading={envoiEnCours}
          onSubmit={handleSubmit}
          onAnnuler={() => navigate("/admin/produits")}
        />
      )}
    </div>
  );
}
