import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchMesCommandes } from "../features/orders/ordersSlice";
import OrderCard from "../features/orders/OrderCard";
import { Button, EmptyState, ErrorMessage, Spinner } from "../components/ui";
import { usePageTitle } from "../utils/usePageTitle";

export default function OrdersPage() {
  usePageTitle("Mes commandes");
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const { mesCommandes, statut, erreur } = useSelector((state) => state.orders);

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchMesCommandes(user.id));
    }
  }, [dispatch, user?.id]);

  return (
    <div className="container">
      <h1 style={{ marginBottom: "var(--space-6)" }}>Mes commandes</h1>

      {statut === "loading" && <Spinner center taille="lg" />}

      {statut === "failed" && (
        <ErrorMessage
          message={erreur}
          onRetry={() => dispatch(fetchMesCommandes(user.id))}
        />
      )}

      {statut === "succeeded" && mesCommandes.length === 0 && (
        <EmptyState
          titre="Aucune commande pour le moment"
          message="Vos commandes passées apparaîtront ici avec leur statut de suivi."
          action={
            <Link to="/produits" style={{ textDecoration: "none" }}>
              <Button>Découvrir la boutique</Button>
            </Link>
          }
        />
      )}

      {statut === "succeeded" && mesCommandes.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
          {mesCommandes.map((cmd) => (
            <OrderCard key={cmd.id} commande={cmd} />
          ))}
        </div>
      )}
    </div>
  );
}
