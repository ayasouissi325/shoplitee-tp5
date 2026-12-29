/**
 * Valide un numéro de téléphone marocain : 05, 06 ou 07 suivi de 8 chiffres.
 */
export function estTelephoneMarocainValide(tel) {
  const nettoye = String(tel ?? "").replace(/[\s.-]/g, "");
  return /^0[5-7]\d{8}$/.test(nettoye);
}

/**
 * Valide un code postal à 5 chiffres.
 */
export function estCodePostalValide(cp) {
  return /^\d{5}$/.test(String(cp ?? "").trim());
}

/**
 * Valide une adresse e-mail basique.
 */
export function estEmailValide(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email ?? "").trim());
}

/**
 * Algorithme de Luhn pour valider un numéro de carte factice.
 */
export function validerLuhn(numero) {
  const chiffres = String(numero ?? "").replace(/\D/g, "");
  if (chiffres.length < 13 || chiffres.length > 19) return false;
  let somme = 0;
  let doubler = false;
  for (let i = chiffres.length - 1; i >= 0; i -= 1) {
    let d = Number(chiffres[i]);
    if (doubler) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    somme += d;
    doubler = !doubler;
  }
  return somme % 10 === 0;
}

/**
 * Vérifie qu'une date d'expiration (MM/AA) est valide et future.
 */
export function estExpirationValide(valeur) {
  const match = String(valeur ?? "").trim().match(/^(\d{2})\/(\d{2})$/);
  if (!match) return false;
  const mois = Number(match[1]);
  const annee = 2000 + Number(match[2]);
  if (mois < 1 || mois > 12) return false;
  const maintenant = new Date();
  const finMois = new Date(annee, mois, 0, 23, 59, 59);
  return finMois >= maintenant;
}

/**
 * Valide un CVV de 3 chiffres.
 */
export function estCvvValide(cvv) {
  return /^\d{3}$/.test(String(cvv ?? "").trim());
}

/**
 * Liste des principales villes marocaines pour le formulaire de livraison.
 */
export const VILLES_MAROC = [
  "Casablanca",
  "Rabat",
  "Marrakech",
  "Fès",
  "Tanger",
  "Agadir",
  "Meknès",
  "Oujda",
  "Kénitra",
  "Tétouan",
  "Safi",
  "Essaouira",
  "El Jadida",
  "Béni Mellal",
  "Nador",
  "Laâyoune",
  "Dakhla",
  "Ifrane",
  "Ouarzazate",
];
