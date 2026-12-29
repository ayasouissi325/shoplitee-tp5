import { useState } from "react";
import { Button, Input } from "../../components/ui";
import {
  validerLuhn,
  estExpirationValide,
  estCvvValide,
} from "../../utils/validation";
import styles from "./Orders.module.css";

export default function PaymentForm({ modeInitial = "livraison", onSuivant, onRetour }) {
  const [mode, setMode] = useState(modeInitial);
  const [carte, setCarte] = useState({ numero: "", expiration: "", cvv: "" });
  const [erreurs, setErreurs] = useState({});

  function handleChange(e) {
    setCarte((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (mode === "carte") {
      const errs = {};
      if (!validerLuhn(carte.numero)) {
        errs.numero = "Numéro de carte invalide (vérification Luhn échouée).";
      }
      if (!estExpirationValide(carte.expiration)) {
        errs.expiration = "Date invalide ou expirée (format MM/AA).";
      }
      if (!estCvvValide(carte.cvv)) {
        errs.cvv = "Le CVV doit contenir exactement 3 chiffres.";
      }
      setErreurs(errs);
      if (Object.keys(errs).length > 0) return;
    }

    // Sécurité : aucune donnée de carte n'est transmise ni stockée !
    onSuivant(mode);
  }

  return (
    <form onSubmit={handleSubmit} className={styles.panel} noValidate>
      <h2>Mode de paiement</h2>

      <div className={styles.paymentOptions}>
        <label
          className={`${styles.optionCard} ${
            mode === "livraison" ? styles.optionActive : ""
          }`}
        >
          <input
            type="radio"
            name="modePaiement"
            checked={mode === "livraison"}
            onChange={() => {
              setMode("livraison");
              setErreurs({});
            }}
          />
          <div>
            <strong>Paiement à la livraison</strong>
            <p className={styles.securityNote}>
              Réglez votre commande en espèces lors de la réception du colis.
            </p>
          </div>
        </label>

        <label
          className={`${styles.optionCard} ${
            mode === "carte" ? styles.optionActive : ""
          }`}
        >
          <input
            type="radio"
            name="modePaiement"
            checked={mode === "carte"}
            onChange={() => setMode("carte")}
          />
          <div>
            <strong>Carte bancaire (simulation)</strong>
            <p className={styles.securityNote}>
              Validation locale par l'algorithme de Luhn. Aucune donnée n'est envoyée ni stockée.
            </p>
          </div>
        </label>
      </div>

      {mode === "carte" && (
        <div className={styles.cardFields}>
          <Input
            label="Numéro de carte factice"
            name="numero"
            value={carte.numero}
            onChange={handleChange}
            error={erreurs.numero}
            placeholder="4242 4242 4242 4242"
            autoComplete="off"
          />
          <div className={styles.row2}>
            <Input
              label="Expiration (MM/AA)"
              name="expiration"
              value={carte.expiration}
              onChange={handleChange}
              error={erreurs.expiration}
              placeholder="12/28"
              maxLength={5}
              autoComplete="off"
            />
            <Input
              label="CVV"
              name="cvv"
              value={carte.cvv}
              onChange={handleChange}
              error={erreurs.cvv}
              placeholder="123"
              maxLength={3}
              autoComplete="off"
            />
          </div>
          <p className={styles.securityNote}>
            Astuce test : utilisez <code>4242 4242 4242 4242</code> (valide selon Luhn).
          </p>
        </div>
      )}

      <div className={styles.actions}>
        <Button variant="ghost" onClick={onRetour}>
          ← Retour
        </Button>
        <Button type="submit">Vérifier ma commande →</Button>
      </div>
    </form>
  );
}
