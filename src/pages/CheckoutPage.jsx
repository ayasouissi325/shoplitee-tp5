import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { selectItems } from "../features/cart/cartSelectors";
import { afficherToast } from "../features/ui/uiSlice";
import ShippingForm from "../features/orders/ShippingForm";
import PaymentForm from "../features/orders/PaymentForm";
import OrderReview from "../features/orders/OrderReview";
import CartSummary from "../features/cart/CartSummary";
import { Stepper } from "../components/ui";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

const ETAPES = ["Livraison", "Paiement", "Vérification"];

export default function CheckoutPage() {
  usePageTitle("Commande");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const items = useSelector(selectItems);
  const user = useSelector((state) => state.auth.user);

  const [etape, setEtape] = useState(0);
  const [adresse, setAdresse] = useState({
    nom: user?.nom ?? "",
    adresse: "",
    ville: "Casablanca",
    codePostal: "",
    telephone: "",
  });
  const [modePaiement, setModePaiement] = useState("livraison");
  const [commandeValidee, setCommandeValidee] = useState(false);

  // Accéder à /commande avec un panier vide redirige vers /panier (SL-302)
  if (items.length === 0 && !commandeValidee) {
    return <Navigate to="/panier" replace />;
  }

  function handleSucces(commande) {
    setCommandeValidee(true);
    dispatch(
      afficherToast({
        type: "succes",
        message: `Commande #${commande.id} confirmée !`,
      })
    );
    navigate(`/commande/confirmation/${commande.id}`, { replace: true });
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: "var(--space-6)" }}>Finaliser ma commande</h1>

      <Stepper etapes={ETAPES} etapeCourante={etape} />

      <div className={styles.twoColLayout}>
        <div>
          {etape === 0 && (
            <ShippingForm
              valeurs={adresse}
              onRetour={() => navigate("/panier")}
              onSuivant={(vals) => {
                setAdresse(vals);
                setEtape(1);
              }}
            />
          )}

          {etape === 1 && (
            <PaymentForm
              modeInitial={modePaiement}
              onRetour={() => setEtape(0)}
              onSuivant={(mode) => {
                setModePaiement(mode);
                setEtape(2);
              }}
            />
          )}

          {etape === 2 && (
            <OrderReview
              adresse={adresse}
              modePaiement={modePaiement}
              onRetour={() => setEtape(1)}
              onSucces={handleSucces}
            />
          )}
        </div>

        <CartSummary afficherBouton={false} afficherPromo={false} />
      </div>
    </div>
  );
}
