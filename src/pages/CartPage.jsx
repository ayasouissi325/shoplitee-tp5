import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectItems, selectNombreArticles } from "../features/cart/cartSelectors";
import CartList from "../features/cart/CartList";
import CartSummary from "../features/cart/CartSummary";
import { Button, EmptyState } from "../components/ui";
import { BagIcon } from "../components/ui/Icons";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

export default function CartPage() {
  usePageTitle("Panier");
  const items = useSelector(selectItems);
  const nbArticles = useSelector(selectNombreArticles);

  if (items.length === 0) {
    return (
      <div className="container">
        <EmptyState
          icone={<BagIcon size={26} />}
          titre="Votre panier est vide"
          message="Ajoutez des articles artisanaux pour commencer vos achats."
          action={
            <Link to="/produits" style={{ textDecoration: "none" }}>
              <Button size="lg">Découvrir nos produits</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: "var(--space-6)" }}>
        Mon panier ({nbArticles} article{nbArticles > 1 ? "s" : ""})
      </h1>

      <div className={styles.twoColLayout}>
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
          <CartList />
          <div>
            <Link to="/produits" style={{ textDecoration: "none" }}>
              <Button variant="secondary">← Continuer mes achats</Button>
            </Link>
          </div>
        </div>

        <CartSummary afficherBouton afficherPromo />
      </div>
    </div>
  );
}
