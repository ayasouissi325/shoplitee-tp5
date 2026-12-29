import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { ajouterAuPanier } from "../cart/cartSlice";
import { toggleFavori, selectEstFavori } from "../favorites/favoritesSlice";
import { afficherToast } from "../ui/uiSlice";
import { Button, Price, QuantitySelector, RatingStars } from "../../components/ui";
import { HeartIcon } from "../../components/ui/Icons";
import styles from "./Products.module.css";

export default function ProductInfo({ produit }) {
  const dispatch = useDispatch();
  const quantiteDansPanier = useSelector(
    (state) => state.cart.items.find((i) => i.id === produit.id)?.quantite ?? 0
  );
  const estFavori = useSelector(selectEstFavori(produit.id));

  const stockRestant = Math.max(0, produit.stock - quantiteDansPanier);
  const [quantite, setQuantite] = useState(1);

  useEffect(() => {
    setQuantite(1);
  }, [produit.id, stockRestant]);

  const rupture = produit.stock === 0;
  const maxPanierAtteint = !rupture && stockRestant === 0;

  let stockLabel = `En stock (${produit.stock} disponibles)`;
  let stockClass = styles.stockOk;
  if (rupture) {
    stockLabel = "Rupture de stock";
    stockClass = styles.stockOut;
  } else if (produit.stock <= 5) {
    stockLabel = `Plus que ${produit.stock} en stock !`;
    stockClass = styles.stockLow;
  }

  function handleAjouter() {
    if (rupture || maxPanierAtteint) return;
    dispatch(ajouterAuPanier({ produit, quantite }));
    dispatch(
      afficherToast({
        type: "succes",
        message: `${quantite} × ${produit.titre} ajouté au panier`,
      })
    );
  }

  function handleFavori() {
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
    <div className={styles.infoPanel}>
      <h1 className={styles.productTitle}>{produit.titre}</h1>

      <RatingStars note={produit.note} nbAvis={produit.nbAvis} showValue />

      <Price centimes={produit.prix} size="xl" />

      <p className={`${styles.stockText} ${stockClass}`}>{stockLabel}</p>
      {quantiteDansPanier > 0 && !rupture && (
        <p style={{ fontSize: "var(--font-size-xs)", color: "var(--color-text-secondary)" }}>
          Déjà {quantiteDansPanier} dans votre panier ({stockRestant} restant
          {stockRestant > 1 ? "s" : ""}).
        </p>
      )}

      <div className={styles.buyRow}>
        <QuantitySelector
          value={stockRestant > 0 ? quantite : 0}
          min={1}
          max={Math.max(1, stockRestant)}
          onChange={setQuantite}
          disabled={rupture || maxPanierAtteint}
        />

        <Button
          size="lg"
          disabled={rupture || maxPanierAtteint}
          onClick={handleAjouter}
        >
          {rupture
            ? "Rupture de stock"
            : maxPanierAtteint
            ? "Stock maximal dans le panier"
            : "Ajouter au panier"}
        </Button>

        <Button
          variant="secondary"
          size="lg"
          onClick={handleFavori}
          aria-label={estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
          aria-pressed={estFavori}
        >
          <HeartIcon size={18} filled={estFavori} />
        </Button>
      </div>

      <div className={styles.descriptionBox}>
        <h2>Description</h2>
        <p className={styles.descriptionText}>{produit.description}</p>
      </div>
    </div>
  );
}
