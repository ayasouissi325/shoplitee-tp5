import { useSelector, useDispatch } from "react-redux";
import { selectNombreArticles } from "../../features/cart/cartSelectors";
import { ouvrirCartDrawer } from "../../features/ui/uiSlice";
import { CartIconSvg } from "../ui/Icons";
import styles from "./Layout.module.css";

export default function CartIcon() {
  const dispatch = useDispatch();
  const nb = useSelector(selectNombreArticles);

  return (
    <button
      type="button"
      className={styles.iconBtn}
      onClick={() => dispatch(ouvrirCartDrawer())}
      aria-label={`Ouvrir le panier (${nb} articles)`}
    >
      <CartIconSvg size={21} />
      {nb > 0 && (
        <span className={styles.badgeCount} aria-hidden="true">
          {nb > 99 ? "99+" : nb}
        </span>
      )}
    </button>
  );
}
