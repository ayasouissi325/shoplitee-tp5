import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { changerQuantite } from "./cartSlice";
import { Price, QuantitySelector, SafeImage } from "../../components/ui";
import { CloseIcon } from "../../components/ui/Icons";
import styles from "./Cart.module.css";

export default function CartItem({ item, onDemanderSuppression }) {
  const dispatch = useDispatch();

  function handleQuantite(nouvelleQte) {
    dispatch(changerQuantite({ id: item.id, quantite: nouvelleQte }));
  }

  return (
    <div className={styles.item}>
      <SafeImage src={item.image} alt={item.titre} className={styles.thumb} />

      <div className={styles.info}>
        <Link to={`/produits/${item.id}`} className={styles.title}>
          {item.titre}
        </Link>
        <span className={styles.unitPrice}>
          Prix unitaire : <Price centimes={item.prix} size="sm" />
        </span>
        {item.quantite >= item.stock && (
          <span style={{ fontSize: "var(--font-size-xs)", color: "var(--color-alert)" }}>
            Stock maximum atteint ({item.stock})
          </span>
        )}
      </div>

      <div className={styles.controlsRow}>
        <QuantitySelector
          value={item.quantite}
          min={1}
          max={item.stock}
          onChange={handleQuantite}
          onDecrementAtMin={() => onDemanderSuppression(item)}
        />

        <Price centimes={item.prix * item.quantite} size="md" />

        <button
          type="button"
          className={styles.removeBtn}
          onClick={() => onDemanderSuppression(item)}
          aria-label={`Supprimer ${item.titre} du panier`}
        >
          <CloseIcon size={16} />
        </button>
      </div>
    </div>
  );
}
