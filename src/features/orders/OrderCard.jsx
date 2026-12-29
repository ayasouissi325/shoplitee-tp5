import { useState } from "react";
import { useDispatch } from "react-redux";
import { ajouterAuPanier } from "../cart/cartSlice";
import { afficherToast } from "../ui/uiSlice";
import { requete } from "../../app/api";
import { Button, Price } from "../../components/ui";
import { formatDate, formatPrix } from "../../utils/formatPrix";
import OrderStatusBadge from "./OrderStatusBadge";
import styles from "./Orders.module.css";

export default function OrderCard({ commande }) {
  const dispatch = useDispatch();
  const [depliee, setDepliee] = useState(false);
  const [reordering, setReordering] = useState(false);

  async function commanderANouveau() {
    setReordering(true);
    let ajoutes = 0;
    let indispo = 0;
    for (const item of commande.items ?? []) {
      try {
        const { donnees: produit } = await requete(`/products/${item.productId}`);
        if (produit && produit.stock > 0) {
          dispatch(ajouterAuPanier({ produit, quantite: item.quantite }));
          ajoutes += 1;
        } else {
          indispo += 1;
        }
      } catch {
        indispo += 1;
      }
    }
    setReordering(false);
    if (ajoutes > 0) {
      dispatch(
        afficherToast({
          type: "succes",
          message:
            indispo > 0
              ? `${ajoutes} produit(s) remis au panier (${indispo} en rupture).`
              : "Articles remis dans votre panier.",
        })
      );
    } else {
      dispatch(
        afficherToast({
          type: "erreur",
          message: "Aucun article de cette commande n'est actuellement en stock.",
        })
      );
    }
  }

  return (
    <article className={styles.orderCard}>
      <button
        type="button"
        className={styles.orderHeader}
        onClick={() => setDepliee((v) => !v)}
        aria-expanded={depliee}
      >
        <div>
          <strong>Commande #{commande.id}</strong>
          <div style={{ fontSize: "var(--font-size-xs)", color: "var(--color-text-secondary)" }}>
            {formatDate(commande.creeLe)}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
          <OrderStatusBadge statut={commande.statut} />
          <Price centimes={commande.total} size="md" />
        </div>
      </button>

      {depliee && (
        <div className={styles.orderBody}>
          <div>
            <strong style={{ fontSize: "var(--font-size-sm)" }}>Articles</strong>
            <div style={{ marginTop: "6px", display: "flex", flexDirection: "column", gap: "4px" }}>
              {commande.items?.map((item, idx) => (
                <div key={idx} className={styles.orderLine}>
                  <span>
                    {item.titre} × {item.quantite}
                  </span>
                  <span>{formatPrix(item.prix * item.quantite)}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ fontSize: "var(--font-size-sm)", color: "var(--color-text-secondary)" }}>
            <strong>Livraison :</strong> {commande.adresse?.nom}, {commande.adresse?.adresse},{" "}
            {commande.adresse?.codePostal} {commande.adresse?.ville}
          </div>

          <div className={styles.orderLine} style={{ borderTop: "1px solid var(--color-border-light)", paddingTop: "8px" }}>
            <span style={{ fontSize: "var(--font-size-xs)", color: "var(--color-text-secondary)" }}>
              Sous-total : {formatPrix(commande.sousTotal)} · Livraison :{" "}
              {commande.livraison === 0 ? "Gratuite" : formatPrix(commande.livraison)}
              {commande.remise > 0 ? ` · Remise : −${formatPrix(commande.remise)}` : ""}
            </span>
            <Button
              size="sm"
              variant="secondary"
              loading={reordering}
              onClick={commanderANouveau}
            >
              Commander à nouveau
            </Button>
          </div>
        </div>
      )}
    </article>
  );
}
