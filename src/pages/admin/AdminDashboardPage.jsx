import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchToutesCommandes,
  selectChiffreAffaires,
  selectNombreCommandes,
  selectPanierMoyen,
} from "../../features/orders/ordersSlice";
import {
  fetchTousProduits,
  selectProduitsEnRupture,
} from "../../features/products/productsSlice";
import AdminNav from "../../features/admin/AdminNav";
import StatCard from "../../features/admin/StatCard";
import { Button, ErrorMessage, Spinner } from "../../components/ui";
import {
  AlertIcon,
  BagIcon,
  PackageIcon,
  TrendUpIcon,
} from "../../components/ui/Icons";
import { formatPrix } from "../../utils/formatPrix";
import { usePageTitle } from "../../utils/usePageTitle";
import adminStyles from "../../features/admin/Admin.module.css";

export default function AdminDashboardPage() {
  usePageTitle("Tableau de bord admin");
  const dispatch = useDispatch();

  const chiffreAffaires = useSelector(selectChiffreAffaires);
  const nbCommandes = useSelector(selectNombreCommandes);
  const panierMoyen = useSelector(selectPanierMoyen);
  const produitsEnRupture = useSelector(selectProduitsEnRupture);
  const { statut, erreur } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchToutesCommandes());
    dispatch(fetchTousProduits());
  }, [dispatch]);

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
        <h1>Administration</h1>
        <Link to="/admin/produits/nouveau" style={{ textDecoration: "none" }}>
          <Button>+ Nouveau produit</Button>
        </Link>
      </div>

      <AdminNav />

      {statut === "loading" && <Spinner center />}
      {statut === "failed" && (
        <ErrorMessage
          message={erreur}
          onRetry={() => {
            dispatch(fetchToutesCommandes());
            dispatch(fetchTousProduits());
          }}
        />
      )}

      <div className={adminStyles.statsGrid}>
        <StatCard
          titre="Chiffre d'affaires (hors annulées)"
          valeur={formatPrix(chiffreAffaires)}
          icone={<TrendUpIcon size={22} />}
        />
        <StatCard
          titre="Nombre de commandes"
          valeur={nbCommandes}
          icone={<BagIcon size={22} />}
        />
        <StatCard
          titre="Panier moyen"
          valeur={formatPrix(panierMoyen)}
          icone={<PackageIcon size={22} />}
        />
        <StatCard
          titre="Produits en rupture"
          valeur={produitsEnRupture.length}
          icone={<AlertIcon size={22} />}
          alert={produitsEnRupture.length > 0}
        />
      </div>

      {produitsEnRupture.length > 0 && (
        <section style={{ marginTop: "var(--space-8)" }}>
          <h2 style={{ marginBottom: "var(--space-3)" }}>
            Produits à réapprovisionner ({produitsEnRupture.length})
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
            {produitsEnRupture.map((p) => (
              <div
                key={p.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "var(--space-3) var(--space-4)",
                  backgroundColor: "var(--color-alert-light)",
                  borderRadius: "var(--radius-md)",
                  gap: "var(--space-3)",
                }}
              >
                <strong>{p.titre}</strong>
                <Link to={`/admin/produits/${p.id}`}>
                  <Button size="sm" variant="secondary">
                    Mettre à jour le stock
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
