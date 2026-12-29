import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchCommandeParId } from "../features/orders/ordersSlice";
import OrderStatusBadge from "../features/orders/OrderStatusBadge";
import { Button, Price, Spinner, ErrorMessage } from "../components/ui";
import { CheckIcon } from "../components/ui/Icons";
import { formatDate, formatPrix } from "../utils/formatPrix";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

export default function OrderConfirmationPage() {
  usePageTitle("Confirmation de commande");
  const { id } = useParams();
  const dispatch = useDispatch();
  const { commandeActuelle, statut, erreur } = useSelector((state) => state.orders);

  useEffect(() => {
    if (!commandeActuelle || String(commandeActuelle.id) !== String(id)) {
      dispatch(fetchCommandeParId(id));
    }
  }, [dispatch, id, commandeActuelle]);

  if (statut === "loading") {
    return (
      <div className="container">
        <Spinner center taille="lg" />
      </div>
    );
  }

  if (statut === "failed" && !commandeActuelle) {
    return (
      <div className="container">
        <ErrorMessage
          message={erreur}
          onRetry={() => dispatch(fetchCommandeParId(id))}
        />
      </div>
    );
  }

  return (
    <div className="container" style={{ display: "flex", justifyContent: "center" }}>
      <div className={styles.cardBox} style={{ textAlign: "center", alignItems: "center" }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "var(--radius-full)",
            backgroundColor: "var(--color-success-light)",
            color: "var(--color-success)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CheckIcon size={28} />
        </div>

        <h1>Merci pour votre commande !</h1>
        <p style={{ color: "var(--color-text-secondary)" }}>
          Votre commande <strong>#{id}</strong> a bien été enregistrée.
        </p>

        {commandeActuelle && (
          <div
            style={{
              width: "100%",
              textAlign: "left",
              backgroundColor: "var(--color-surface)",
              borderRadius: "var(--radius-md)",
              padding: "var(--space-4)",
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-2)",
              fontSize: "var(--font-size-sm)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Date</span>
              <strong>{formatDate(commandeActuelle.creeLe)}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Statut</span>
              <OrderStatusBadge statut={commandeActuelle.statut} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Livraison</span>
              <span>
                {commandeActuelle.livraison === 0
                  ? "Gratuite"
                  : formatPrix(commandeActuelle.livraison)}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderTop: "1px solid var(--color-border)",
                paddingTop: "var(--space-2)",
                fontWeight: 700,
              }}
            >
              <span>Total payé / à payer</span>
              <Price centimes={commandeActuelle.total} size="md" />
            </div>
          </div>
        )}

        <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap", justifyContent: "center" }}>
          <Link to="/compte/commandes" style={{ textDecoration: "none" }}>
            <Button>Voir mes commandes</Button>
          </Link>
          <Link to="/produits" style={{ textDecoration: "none" }}>
            <Button variant="secondary">Continuer mes achats</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
