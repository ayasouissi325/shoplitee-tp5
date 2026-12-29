import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  selectSousTotal,
  selectLivraison,
  selectRemise,
  selectTotal,
  selectPromo,
  selectManqueLivraisonGratuite,
} from "./cartSelectors";
import { Button, Price } from "../../components/ui";
import { formatPrix } from "../../utils/formatPrix";
import PromoCodeForm from "./PromoCodeForm";
import styles from "./Cart.module.css";

export default function CartSummary({ afficherBouton = true, afficherPromo = true }) {
  const sousTotal = useSelector(selectSousTotal);
  const livraison = useSelector(selectLivraison);
  const remise = useSelector(selectRemise);
  const total = useSelector(selectTotal);
  const promo = useSelector(selectPromo);
  const manqueLivraison = useSelector(selectManqueLivraisonGratuite);

  return (
    <aside className={styles.summary} aria-label="Récapitulatif du panier">
      <h2 className={styles.summaryTitle}>Récapitulatif</h2>

      <div className={styles.row}>
        <span>Sous-total</span>
        <Price centimes={sousTotal} size="sm" />
      </div>

      <div className={styles.row}>
        <span>Livraison</span>
        <span style={{ fontWeight: 600, color: livraison === 0 ? "var(--color-success)" : "var(--color-text)" }}>
          {livraison === 0 ? "Gratuite" : formatPrix(livraison)}
        </span>
      </div>

      {manqueLivraison > 0 && (
        <p className={styles.freeShippingHint}>
          Plus que {formatPrix(manqueLivraison)} pour la livraison gratuite
        </p>
      )}

      {remise > 0 && promo && (
        <div className={`${styles.row} ${styles.discountRow}`}>
          <span>Remise ({promo.pourcentage} %)</span>
          <span>−{formatPrix(remise)}</span>
        </div>
      )}

      {afficherPromo && <PromoCodeForm />}

      <div className={styles.totalRow}>
        <span>Total TTC</span>
        <Price centimes={total} size="lg" />
      </div>

      {afficherBouton && (
        <Link to="/commande" style={{ textDecoration: "none" }}>
          <Button size="lg" fullWidth>
            Passer la commande
          </Button>
        </Link>
      )}

      <p className={styles.note}>
        Livraison gratuite dès 500,00 MAD, sinon 35,00 MAD.
      </p>
    </aside>
  );
}
