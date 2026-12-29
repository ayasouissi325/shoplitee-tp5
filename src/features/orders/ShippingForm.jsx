import { useState } from "react";
import { Button, Input, Select } from "../../components/ui";
import {
  VILLES_MAROC,
  estCodePostalValide,
  estTelephoneMarocainValide,
} from "../../utils/validation";
import styles from "./Orders.module.css";

const VILLES_OPTIONS = VILLES_MAROC.map((v) => ({ value: v, label: v }));

export default function ShippingForm({ valeurs, onSuivant, onRetour }) {
  const [form, setForm] = useState(valeurs);
  const [erreurs, setErreurs] = useState({});

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (form.nom.trim().length < 2) errs.nom = "Veuillez saisir votre nom complet.";
    if (form.adresse.trim().length < 5) errs.adresse = "Adresse trop courte.";
    if (!form.ville) errs.ville = "Veuillez sélectionner une ville.";
    if (!estCodePostalValide(form.codePostal)) {
      errs.codePostal = "Code postal invalide (5 chiffres).";
    }
    if (!estTelephoneMarocainValide(form.telephone)) {
      errs.telephone = "Numéro invalide (format : 06XXXXXXXX)";
    }

    setErreurs(errs);
    if (Object.keys(errs).length > 0) return;

    onSuivant(form);
  }

  return (
    <form onSubmit={handleSubmit} className={styles.panel} noValidate>
      <h2>Adresse de livraison</h2>

      <Input
        label="Nom complet"
        name="nom"
        value={form.nom}
        onChange={handleChange}
        error={erreurs.nom}
        placeholder="Ex : Salma Benali"
      />

      <Input
        label="Adresse"
        name="adresse"
        value={form.adresse}
        onChange={handleChange}
        error={erreurs.adresse}
        placeholder="Rue, numéro, appartement…"
      />

      <div className={styles.row2}>
        <Select
          label="Ville"
          name="ville"
          placeholder="Choisir une ville"
          options={VILLES_OPTIONS}
          value={form.ville}
          onChange={handleChange}
          error={erreurs.ville}
        />
        <Input
          label="Code postal"
          name="codePostal"
          value={form.codePostal}
          onChange={handleChange}
          error={erreurs.codePostal}
          placeholder="20000"
          maxLength={5}
        />
      </div>

      <Input
        label="Téléphone"
        name="telephone"
        type="tel"
        value={form.telephone}
        onChange={handleChange}
        error={erreurs.telephone}
        placeholder="06XXXXXXXX"
      />

      <div className={styles.actions}>
        <Button variant="ghost" onClick={onRetour}>
          ← Retour au panier
        </Button>
        <Button type="submit">Continuer →</Button>
      </div>
    </form>
  );
}
