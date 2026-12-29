import { useEffect, useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchToutesCommandes } from "../../features/orders/ordersSlice";
import AdminNav from "../../features/admin/AdminNav";
import OrdersTable from "../../features/admin/OrdersTable";
import { ErrorMessage, Select, Spinner } from "../../components/ui";
import { STATUTS_COMMANDES } from "../../features/orders/OrderStatusBadge";
import { usePageTitle } from "../../utils/usePageTitle";

const FILTRE_OPTIONS = [
  { value: "", label: "Tous les statuts" },
  ...STATUTS_COMMANDES,
];

export default function AdminOrdersPage() {
  usePageTitle("Gestion des commandes (admin)");
  const dispatch = useDispatch();
  const { toutes, statut, erreur } = useSelector((state) => state.orders);
  const [filtreStatut, setFiltreStatut] = useState("");

  useEffect(() => {
    dispatch(fetchToutesCommandes());
  }, [dispatch]);

  const commandesFiltrees = useMemo(() => {
    if (!filtreStatut) return toutes;
    return toutes.filter((o) => o.statut === filtreStatut);
  }, [toutes, filtreStatut]);

  return (
    <div className="container">
      <h1 style={{ marginBottom: "var(--space-4)" }}>Gestion des commandes</h1>
      <AdminNav />

      <div style={{ maxWidth: "240px", marginBottom: "var(--space-4)" }}>
        <Select
          label="Filtrer par statut"
          options={FILTRE_OPTIONS}
          value={filtreStatut}
          onChange={(e) => setFiltreStatut(e.target.value)}
        />
      </div>

      {statut === "loading" && <Spinner center taille="lg" />}
      {statut === "failed" && (
        <ErrorMessage
          message={erreur}
          onRetry={() => dispatch(fetchToutesCommandes())}
        />
      )}
      {statut === "succeeded" && <OrdersTable commandes={commandesFiltrees} />}
    </div>
  );
}
