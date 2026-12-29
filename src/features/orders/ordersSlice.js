import { createSlice, createAsyncThunk, createSelector } from "@reduxjs/toolkit";
import { requete } from "../../app/api";
import { viderPanier, ajusterStockLigne } from "../cart/cartSlice";
import {
  selectItems,
  selectSousTotal,
  selectLivraison,
  selectRemise,
  selectTotal,
  selectPromo,
} from "../cart/cartSelectors";

export const passerCommande = createAsyncThunk(
  "orders/passerCommande",
  async ({ adresse, modePaiement }, { getState, dispatch, rejectWithValue }) => {
    const state = getState();
    const user = state.auth.user;
    const items = selectItems(state);

    if (!user) {
      return rejectWithValue("Vous devez être connecté pour commander.");
    }
    if (items.length === 0) {
      return rejectWithValue("Votre panier est vide.");
    }

    try {
      // 1. Revérification du stock sur le serveur avant la commande
      const produitsServeur = await Promise.all(
        items.map(async (item) => {
          const { donnees } = await requete(`/products/${item.id}`);
          return { item, produit: donnees };
        })
      );

      const problemes = [];
      for (const { item, produit } of produitsServeur) {
        if (!produit || produit.stock < item.quantite) {
          const dispo = produit?.stock ?? 0;
          dispatch(ajusterStockLigne({ id: item.id, stock: dispo }));
          if (dispo === 0) {
            problemes.push(`« ${item.titre} » est en rupture de stock et a été retiré.`);
          } else {
            problemes.push(
              `« ${item.titre} » n'est plus disponible qu'en ${dispo} exemplaire(s) (panier ajusté).`
            );
          }
        }
      }

      if (problemes.length > 0) {
        return rejectWithValue(problemes.join(" "));
      }

      // 2. Recopie des prix/titres et calcul des montants en centimes
      const sousTotal = selectSousTotal(state);
      const livraison = selectLivraison(state);
      const remise = selectRemise(state);
      const total = selectTotal(state);
      const promo = selectPromo(state);

      const commandePayload = {
        userId: user.id,
        items: items.map((item) => ({
          productId: item.id,
          titre: item.titre,
          prix: item.prix,
          quantite: item.quantite,
        })),
        adresse: {
          nom: adresse.nom.trim(),
          adresse: adresse.adresse.trim(),
          ville: adresse.ville,
          codePostal: adresse.codePostal.trim(),
          telephone: adresse.telephone.replace(/[\s.-]/g, ""),
        },
        modePaiement, // "livraison" | "carte" (aucune donnée de carte envoyée ni stockée)
        sousTotal,
        livraison,
        remise,
        codePromo: promo?.code ?? null,
        total,
        statut: "en_attente",
        creeLe: new Date().toISOString(),
      };

      const { donnees: commandeCreee } = await requete("/orders", {
        method: "POST",
        body: JSON.stringify(commandePayload),
      });

      // 3. Diminution du stock de chaque produit commandé
      await Promise.all(
        produitsServeur.map(({ item, produit }) =>
          requete(`/products/${item.id}`, {
            method: "PATCH",
            body: JSON.stringify({
              stock: Math.max(0, produit.stock - item.quantite),
            }),
          })
        )
      );

      // 4. Vidage du panier
      dispatch(viderPanier());

      return commandeCreee;
    } catch (e) {
      return rejectWithValue(e.message || "Erreur lors de la validation de la commande.");
    }
  }
);

export const fetchMesCommandes = createAsyncThunk(
  "orders/fetchMesCommandes",
  async (userId, { rejectWithValue }) => {
    try {
      const { donnees } = await requete(
        `/orders?userId=${userId}&_sort=creeLe&_order=desc`
      );
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const fetchCommandeParId = createAsyncThunk(
  "orders/fetchCommandeParId",
  async (id, { rejectWithValue }) => {
    try {
      const { donnees } = await requete(`/orders/${id}`);
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const fetchToutesCommandes = createAsyncThunk(
  "orders/fetchToutesCommandes",
  async (_, { rejectWithValue }) => {
    try {
      const { donnees } = await requete("/orders?_sort=creeLe&_order=desc");
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const changerStatutCommande = createAsyncThunk(
  "orders/changerStatutCommande",
  async ({ id, statut, ancienStatut, items }, { rejectWithValue }) => {
    try {
      const { donnees: maj } = await requete(`/orders/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ statut }),
      });

      // Annuler une commande remet les produits en stock
      if (statut === "annulee" && ancienStatut !== "annulee" && Array.isArray(items)) {
        await Promise.all(
          items.map(async (item) => {
            try {
              const { donnees: prod } = await requete(`/products/${item.productId}`);
              await requete(`/products/${item.productId}`, {
                method: "PATCH",
                body: JSON.stringify({ stock: prod.stock + item.quantite }),
              });
            } catch {
              // Ignorer si un produit a été supprimé entre-temps
            }
          })
        );
      }

      return maj;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

const initialState = {
  mesCommandes: [],
  toutes: [],
  commandeActuelle: null,
  statut: "idle",
  creationStatut: "idle",
  erreur: null,
  creationErreur: null,
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    effacerErreurCreation(state) {
      state.creationErreur = null;
      if (state.creationStatut === "failed") state.creationStatut = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      /* Création */
      .addCase(passerCommande.pending, (state) => {
        state.creationStatut = "loading";
        state.creationErreur = null;
      })
      .addCase(passerCommande.fulfilled, (state, action) => {
        state.creationStatut = "succeeded";
        state.commandeActuelle = action.payload;
        state.mesCommandes.unshift(action.payload);
      })
      .addCase(passerCommande.rejected, (state, action) => {
        state.creationStatut = "failed";
        state.creationErreur = action.payload ?? action.error.message;
      })

      /* Mes commandes */
      .addCase(fetchMesCommandes.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(fetchMesCommandes.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.mesCommandes = action.payload;
      })
      .addCase(fetchMesCommandes.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })

      /* Détail commande */
      .addCase(fetchCommandeParId.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(fetchCommandeParId.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.commandeActuelle = action.payload;
      })
      .addCase(fetchCommandeParId.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })

      /* Admin : toutes les commandes */
      .addCase(fetchToutesCommandes.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(fetchToutesCommandes.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.toutes = action.payload;
      })
      .addCase(fetchToutesCommandes.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })

      /* Changement de statut */
      .addCase(changerStatutCommande.fulfilled, (state, action) => {
        const maj = action.payload;
        const idxAll = state.toutes.findIndex((o) => o.id === maj.id);
        if (idxAll !== -1) state.toutes[idxAll] = maj;
        const idxMine = state.mesCommandes.findIndex((o) => o.id === maj.id);
        if (idxMine !== -1) state.mesCommandes[idxMine] = maj;
        if (state.commandeActuelle?.id === maj.id) state.commandeActuelle = maj;
      });
  },
});

/* Sélecteurs d'agrégation — tableau de bord admin (SL-402) */
export const selectToutesCommandes = (state) => state.orders.toutes;

export const selectCommandesValides = createSelector(
  [selectToutesCommandes],
  (commandes) => commandes.filter((o) => o.statut !== "annulee")
);

export const selectChiffreAffaires = createSelector(
  [selectCommandesValides],
  (commandes) => commandes.reduce((somme, o) => somme + (o.total ?? 0), 0)
);

export const selectNombreCommandes = createSelector(
  [selectToutesCommandes],
  (commandes) => commandes.length
);

export const selectPanierMoyen = createSelector(
  [selectChiffreAffaires, selectCommandesValides],
  (ca, valides) => (valides.length > 0 ? Math.round(ca / valides.length) : 0)
);

export const { effacerErreurCreation } = ordersSlice.actions;
export default ordersSlice.reducer;
