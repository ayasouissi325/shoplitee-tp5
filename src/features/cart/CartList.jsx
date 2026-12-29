import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { retirerDuPanier } from "./cartSlice";
import { selectItems } from "./cartSelectors";
import { ConfirmDialog } from "../../components/ui";
import { afficherToast } from "../ui/uiSlice";
import CartItem from "./CartItem";
import styles from "./Cart.module.css";

export default function CartList() {
  const dispatch = useDispatch();
  const items = useSelector(selectItems);
  const [aSupprimer, setASupprimer] = useState(null);

  function confirmerSuppression() {
    if (!aSupprimer) return;
    dispatch(retirerDuPanier(aSupprimer.id));
    dispatch(
      afficherToast({
        type: "info",
        message: `${aSupprimer.titre} retiré du panier`,
      })
    );
    setASupprimer(null);
  }

  return (
    <>
      <div className={styles.list}>
        {items.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onDemanderSuppression={(it) => setASupprimer(it)}
          />
        ))}
      </div>

      <ConfirmDialog
        ouverte={Boolean(aSupprimer)}
        titre="Retirer du panier"
        message={
          aSupprimer
            ? `Voulez-vous vraiment retirer « ${aSupprimer.titre} » de votre panier ?`
            : ""
        }
        labelConfirmer="Supprimer"
        onConfirmer={confirmerSuppression}
        onAnnuler={() => setASupprimer(null)}
      />
    </>
  );
}
