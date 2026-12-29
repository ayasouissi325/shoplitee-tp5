import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { fermerCartDrawer } from "./uiSlice";
import { retirerDuPanier } from "../cart/cartSlice";
import {
  selectItems,
  selectNombreArticles,
  selectSousTotal,
} from "../cart/cartSelectors";
import { Button, Price, EmptyState, SafeImage } from "../../components/ui";
import { CloseIcon, TrashIcon, BagIcon } from "../../components/ui/Icons";
import styles from "./CartDrawer.module.css";

export default function CartDrawer() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const ouvert = useSelector((state) => state.ui.cartDrawerOuvert);
  const items = useSelector(selectItems);
  const nbArticles = useSelector(selectNombreArticles);
  const sousTotal = useSelector(selectSousTotal);

  useEffect(() => {
    if (!ouvert) return undefined;
    function handleKey(e) {
      if (e.key === "Escape") dispatch(fermerCartDrawer());
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [ouvert, dispatch]);

  if (!ouvert) return null;

  function allerVers(path) {
    dispatch(fermerCartDrawer());
    navigate(path);
  }

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) dispatch(fermerCartDrawer());
      }}
    >
      <aside className={styles.drawer} role="dialog" aria-modal="true" aria-label="Aperçu du panier">
        <div className={styles.header}>
          <h2 className={styles.title}>Mon panier ({nbArticles})</h2>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={() => dispatch(fermerCartDrawer())}
            aria-label="Fermer le panier"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <div className={styles.content}>
          {items.length === 0 ? (
            <EmptyState
              icone={<BagIcon size={24} />}
              titre="Votre panier est vide"
              message="Découvrez nos créations artisanales marocaines."
              action={
                <Button onClick={() => allerVers("/produits")}>
                  Découvrir nos produits
                </Button>
              }
            />
          ) : (
            items.map((item) => (
              <div key={item.id} className={styles.item}>
                <SafeImage
                  src={item.image}
                  alt={item.titre}
                  className={styles.thumb}
                />
                <div className={styles.info}>
                  <Link
                    to={`/produits/${item.id}`}
                    className={styles.itemTitle}
                    onClick={() => dispatch(fermerCartDrawer())}
                  >
                    {item.titre}
                  </Link>
                  <div className={styles.itemMeta}>
                    Qté : {item.quantite} × <Price centimes={item.prix} size="sm" />
                  </div>
                </div>
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={() => dispatch(retirerDuPanier(item.id))}
                  aria-label={`Retirer ${item.titre}`}
                >
                  <TrashIcon size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.subtotalRow}>
              <span>Sous-total</span>
              <Price centimes={sousTotal} size="lg" />
            </div>
            <div className={styles.buttons}>
              <Button variant="secondary" fullWidth onClick={() => allerVers("/panier")}>
                Voir le panier
              </Button>
              <Button variant="primary" fullWidth onClick={() => allerVers("/commande")}>
                Commander
              </Button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
