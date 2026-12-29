import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { ajouterAuPanier } from "../cart/cartSlice";
import { toggleFavori, selectEstFavori } from "../favorites/favoritesSlice";
import { afficherToast } from "../ui/uiSlice";
import { Badge, Button, Price, RatingStars, SafeImage } from "../../components/ui";
import { HeartIcon } from "../../components/ui/Icons";
import styles from "./Products.module.css";

export default function ProductCard({ produit }) {
  const dispatch = useDispatch();
  const quantiteDansPanier = useSelector(
    (state) => state.cart.items.find((i) => i.id === produit.id)?.quantite ?? 0
  );
  const estFavori = useSelector(selectEstFavori(produit.id));

  const rupture = produit.stock === 0;
  const maxAtteint = !rupture && quantiteDansPanier >= produit.stock;

  function handleAjouter() {
    if (rupture || maxAtteint) return;
    dispatch(ajouterAuPanier({ produit, quantite: 1 }));
    dispatch(
      afficherToast({
        type: "succes",
        message: `${produit.titre} ajouté au panier`,
      })
    );
  }

  function handleToggleFavori() {
    dispatch(toggleFavori(produit));
    dispatch(
      afficherToast({
        type: "info",
        message: estFavori
          ? "Retiré des favoris"
          : `${produit.titre} ajouté aux favoris`,
      })
    );
  }

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Link to={`/produits/${produit.id}`} aria-label={produit.titre}>
          <SafeImage
            src={produit.images?.[0]}
            alt={produit.titre}
            className={styles.image}
          />
        </Link>

        <div className={styles.topBadges}>
          {rupture && <Badge color="alert">Rupture</Badge>}
          {!rupture && produit.stock <= 5 && (
            <Badge color="warning">Stock limité</Badge>
          )}
        </div>

        <button
          type="button"
          className={`${styles.favBtn} ${estFavori ? styles.favActive : ""}`}
          onClick={handleToggleFavori}
          aria-label={estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
          aria-pressed={estFavori}
        >
          <HeartIcon size={17} filled={estFavori} />
        </button>
      </div>

      <div className={styles.body}>
        <Link to={`/produits/${produit.id}`} className={styles.title}>
          {produit.titre}
        </Link>
        <RatingStars note={produit.note} nbAvis={produit.nbAvis} />

        <div className={styles.footer}>
          <Price centimes={produit.prix} size="md" />
          <Button
            size="sm"
            variant={rupture ? "ghost" : "primary"}
            disabled={rupture || maxAtteint}
            onClick={handleAjouter}
          >
            {rupture ? "Rupture" : maxAtteint ? "Max atteint" : "Ajouter"}
          </Button>
        </div>
      </div>
    </article>
  );
}
