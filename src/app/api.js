export const API = "http://localhost:3001";

/**
 * Enveloppe centralisée autour de fetch pour communiquer avec json-server.
 * Retourne les données JSON ainsi que l'en-tête X-Total-Count (pagination).
 */
export async function requete(chemin, options = {}) {
  const { headers = {}, ...reste } = options;
  const res = await fetch(API + chemin, {
    headers: { "Content-Type": "application/json", ...headers },
    ...reste,
  });

  if (!res.ok) {
    throw new Error(`Erreur serveur (${res.status})`);
  }

  const text = await res.text();
  const donnees = text ? JSON.parse(text) : null;
  const totalHeader = res.headers.get("X-Total-Count");
  const total = totalHeader !== null ? Number(totalHeader) : Array.isArray(donnees) ? donnees.length : 0;

  return { donnees, total };
}
