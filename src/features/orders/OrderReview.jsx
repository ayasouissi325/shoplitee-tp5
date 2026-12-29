import { useSelector, useDispatch } from "react-redux";
import { passerCommande } from "./ordersSlice";
import { selectItems, selectSousTotal, selectLivraison, selectRemise, selectTotal } from "../cart/cartSelectors";
import { Button, Price } from "../../components/ui";
import { formatPrix } from "../../utils/formatPrix";
import styles from "./Orders.module.css";

export default function OrderReview({ adresse, modePaiement, onRetour, onSucces }) {
  const dispatch = useDispatch();
  const items = useSelector(selectItems);
  const sousTotal = useSelector(selectSousTotal);
  const livraison = useSelector(selectLivraison);
  const remise = useSelector(selectRemise);
  const total = useSelector(selectTotal);
  const { creationStatut, creationErreur } = useSelector((state) => state.orders);

  async function confirmer() {
    const action = await dispatch(passerCommande({ adresse, modePaiement }));
    if (passerCommande.fulfilled.match(action)) {
      onSucces(action.payload);
    }
  }

  return (
    <div className={styles.panel}>
      <h2>Vérification de la commande</h2>

      {creationErreur && (
        <div
          style={{
            backgroundColor: "var(--color-alert-light)",
            color: "var(--color-alert)",
            padding: "var(--space-3)",
            borderRadius: "var(--radius-md)",
            fontSize: "var(--font-size-sm)",
            fontWeight: 500,
          }}
          role="alert"
        >
          {creationErreur}
        </div>
      )}

      <div className={styles.reviewBlock}>
        <strong>Adresse de livraison</strong>
        <span>{adresse.nom}</span>
        <span>{adresse.adresse}</span>
        <span>
          {adresse.codePostal} {adresse.ville}
        </span>
        <span>Tél. : {adresse.telephone}</span>
      </div>

      <div className={styles.reviewBlock}>
        <strong>Mode de paiement</strong>
        <span>
          {modePaiement === "carte"
            ? "Carte bancaire (simulé — validé localement)"
            : "Paiement à la livraison"}
        </span>
      </div>

      <div className={styles.reviewBlock}>
        <strong>Articles ({items.length} ligne{items.length > 1 ? "s" : ""})</strong>
        {items.map((item) => (
          <div key={item.id} className={styles.orderLine}>
            <span>
              {item.titre} × {item.quantite}
            </span>
            <Price centimes={item.prix * item.quantite} size="sm" />
          </div>
        ))}
        <div className={styles.orderLine} style={{ borderTop: "1px solid var(--color-border)", paddingTop: "8px", marginTop: "4px" }}>
          <span>Sous-total</span>
          <span>{formatPrix(sousTotal)}</span>
        </div>
        <div className={styles.orderLine}>
          <span>Livraison</span>
          <span>{livraison === 0 ? "Gratuite" : formatPrix(livraison)}</span>
        </div>
        {remise > 0 && (
          <div className={styles.orderLine} style={{ color: "var(--color-success)" }}>
            <span>Remise</span>
            <span>−{formatPrix(remise)}</span>
          </div>
        )}
        <div className={styles.orderLine} style={{ fontWeight: 700, fontSize: "var(--font-size-md)" }}>
          <span>Total TTC</span>
          <Price centimes={total} size="md" />
        </div>
      </div>

      <div className={styles.actions}>
        <Button variant="ghost" onClick={onRetour} disabled={creationStatut === "loading"}>
          ← Retour
        </Button>
        <Button
          size="lg"
          loading={creationStatut === "loading"}
          onClick={confirmer}
        >
          Confirmer la commande
        </Button>
      </div>
    </div>
  );
}
