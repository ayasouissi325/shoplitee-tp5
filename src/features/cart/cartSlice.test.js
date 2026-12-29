import { describe, it, expect } from "vitest";
import cartReducer, {
  ajouterAuPanier,
  changerQuantite,
  retirerDuPanier,
  viderPanier,
  retirerPromo,
  ajusterStockLigne,
} from "./cartSlice";
import {
  selectNombreArticles,
  selectSousTotal,
  selectLivraison,
  selectRemise,
  selectTotal,
  selectManqueLivraisonGratuite,
  LIVRAISON_GRATUITE_DES,
  FRAIS_LIVRAISON,
} from "./cartSelectors";

const tajine = {
  id: 2,
  titre: "Tajine décoratif",
  prix: 34900,
  stock: 5,
  images: ["/img/tajine-1.jpg"],
};

const savon = {
  id: 42,
  titre: "Savon solide fleur d'oranger",
  prix: 4900,
  stock: 10,
  images: ["/img/savon.jpg"],
};

const produitRupture = {
  id: 3,
  titre: "Savon noir à l'argan",
  prix: 4500,
  stock: 0,
  images: ["/img/savon-1.jpg"],
};

const emptyState = {
  items: [],
  promo: null,
  promoStatut: "idle",
  promoErreur: null,
};

describe("cartSlice reducer (SL-202)", () => {
  it("1. retourne l'état initial vide", () => {
    expect(cartReducer(undefined, { type: "@@init" })).toEqual(emptyState);
  });

  it("2. ajoute un nouveau produit au panier", () => {
    const state = cartReducer(emptyState, ajouterAuPanier({ produit: tajine, quantite: 1 }));
    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toMatchObject({
      id: 2,
      titre: "Tajine décoratif",
      prix: 34900,
      quantite: 1,
      stock: 5,
    });
  });

  it("3. augmente la quantité au lieu de dupliquer une ligne existante", () => {
    let state = cartReducer(emptyState, ajouterAuPanier({ produit: tajine, quantite: 2 }));
    state = cartReducer(state, ajouterAuPanier({ produit: tajine, quantite: 1 }));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantite).toBe(3);
  });

  it("4. ne dépasse jamais le stock lors d'ajouts successifs", () => {
    let state = cartReducer(emptyState, ajouterAuPanier({ produit: tajine, quantite: 4 }));
    state = cartReducer(state, ajouterAuPanier({ produit: tajine, quantite: 10 }));
    expect(state.items[0].quantite).toBe(5);
  });

  it("5. ignore l'ajout d'un produit en rupture de stock", () => {
    const state = cartReducer(emptyState, ajouterAuPanier({ produit: produitRupture, quantite: 1 }));
    expect(state.items).toHaveLength(0);
  });

  it("6. borne changerQuantite entre 1 et le stock disponible", () => {
    let state = cartReducer(emptyState, ajouterAuPanier({ produit: tajine, quantite: 2 }));
    state = cartReducer(state, changerQuantite({ id: 2, quantite: 99 }));
    expect(state.items[0].quantite).toBe(5);
    state = cartReducer(state, changerQuantite({ id: 2, quantite: 0 }));
    expect(state.items[0].quantite).toBe(1);
  });

  it("7. retire une ligne spécifique avec retirerDuPanier", () => {
    let state = cartReducer(emptyState, ajouterAuPanier({ produit: tajine }));
    state = cartReducer(state, ajouterAuPanier({ produit: savon }));
    state = cartReducer(state, retirerDuPanier(2));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBe(42);
  });

  it("8. vide complètement le panier et retire le code promo", () => {
    let state = {
      items: [{ id: 2, titre: "Tajine", prix: 34900, image: "", stock: 5, quantite: 2 }],
      promo: { code: "ETUDIANT10", pourcentage: 10, actif: true },
      promoStatut: "succeeded",
      promoErreur: null,
    };
    state = cartReducer(state, retirerPromo());
    expect(state.promo).toBeNull();
    state = cartReducer(state, viderPanier());
    expect(state).toEqual(emptyState);
  });

  it("9. ajuste ou retire une ligne quand le stock serveur baisse", () => {
    let state = cartReducer(emptyState, ajouterAuPanier({ produit: tajine, quantite: 4 }));
    state = cartReducer(state, ajusterStockLigne({ id: 2, stock: 2 }));
    expect(state.items[0].quantite).toBe(2);
    expect(state.items[0].stock).toBe(2);

    state = cartReducer(state, ajusterStockLigne({ id: 2, stock: 0 }));
    expect(state.items).toHaveLength(0);
  });
});

describe("cartSelectors (SL-202)", () => {
  const buildState = (items, promo = null) => ({
    cart: { items, promo, promoStatut: "idle", promoErreur: null },
  });

  it("1. retourne 0 pour tous les totaux quand le panier est vide (livraison gratuite)", () => {
    const state = buildState([]);
    expect(selectNombreArticles(state)).toBe(0);
    expect(selectSousTotal(state)).toBe(0);
    expect(selectLivraison(state)).toBe(0);
    expect(selectRemise(state)).toBe(0);
    expect(selectTotal(state)).toBe(0);
    expect(selectManqueLivraisonGratuite(state)).toBe(0);
  });

  it("2. applique 35,00 MAD de livraison sous 500,00 MAD et calcule le montant manquant", () => {
    const state = buildState([{ id: 2, prix: 38000, quantite: 1 }]);
    expect(selectSousTotal(state)).toBe(38000);
    expect(selectLivraison(state)).toBe(FRAIS_LIVRAISON);
    expect(selectManqueLivraisonGratuite(state)).toBe(LIVRAISON_GRATUITE_DES - 38000);
    expect(selectTotal(state)).toBe(41500);
  });

  it("3. offre la livraison à partir de 500,00 MAD exact", () => {
    const state = buildState([{ id: 1, prix: 50000, quantite: 1 }]);
    expect(selectLivraison(state)).toBe(0);
    expect(selectManqueLivraisonGratuite(state)).toBe(0);
    expect(selectTotal(state)).toBe(50000);
  });

  it("4. calcule la remise en centimes entiers sans bug d'arrondi", () => {
    const state = buildState(
      [
        { id: 1, prix: 89000, quantite: 1 },
        { id: 2, prix: 34900, quantite: 2 },
        { id: 3, prix: 4500, quantite: 3 },
      ],
      { code: "ETUDIANT10", pourcentage: 10, actif: true }
    );
    // 89000 + 69800 + 13500 = 172300 (exemple exact de la maquette 3 !)
    expect(selectNombreArticles(state)).toBe(6);
    expect(selectSousTotal(state)).toBe(172300);
    expect(selectLivraison(state)).toBe(0);
    expect(selectRemise(state)).toBe(17230);
    expect(selectTotal(state)).toBe(155070);
  });

  it("5. mémorise le résultat avec createSelector quand items ne change pas", () => {
    const state = buildState([{ id: 2, prix: 34900, quantite: 2 }]);
    const r1 = selectTotal(state);
    const r2 = selectTotal({ ...state, ui: { toasts: [] } });
    expect(r1).toBe(r2);
    expect(selectTotal.recomputations()).toBeGreaterThan(0);
  });
});
