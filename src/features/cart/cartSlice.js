import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { requete } from "../../app/api";

const initialState = {
  items: [],
  promo: null,
  promoStatut: "idle",
  promoErreur: null,
};

export const verifierCodePromo = createAsyncThunk(
  "cart/verifierCodePromo",
  async (codeBrut, { rejectWithValue }) => {
    const code = String(codeBrut ?? "").trim().toUpperCase();
    if (!code) {
      return rejectWithValue("Veuillez saisir un code promo.");
    }
    try {
      const { donnees } = await requete(
        `/promos?code=${encodeURIComponent(code)}&actif=true`
      );
      if (!donnees || donnees.length === 0) {
        return rejectWithValue("Code promo invalide ou expiré.");
      }
      return donnees[0];
    } catch (e) {
      return rejectWithValue(e.message || "Impossible de vérifier le code promo.");
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    ajouterAuPanier(state, action) {
      const { produit, quantite = 1 } = action.payload;
      if (!produit || produit.stock <= 0 || quantite <= 0) return;

      const ligne = state.items.find((i) => i.id === produit.id);
      if (ligne) {
        ligne.stock = produit.stock;
        ligne.prix = produit.prix;
        ligne.titre = produit.titre;
        ligne.quantite = Math.min(ligne.quantite + quantite, produit.stock);
      } else {
        state.items.push({
          id: produit.id,
          titre: produit.titre,
          prix: produit.prix,
          image: produit.images?.[0] ?? "",
          stock: produit.stock,
          quantite: Math.min(quantite, produit.stock),
        });
      }
    },
    changerQuantite(state, action) {
      const { id, quantite } = action.payload;
      const ligne = state.items.find((i) => i.id === id);
      if (ligne) {
        ligne.quantite = Math.max(1, Math.min(quantite, ligne.stock));
      }
    },
    retirerDuPanier(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    ajusterStockLigne(state, action) {
      const { id, stock } = action.payload;
      if (stock <= 0) {
        state.items = state.items.filter((i) => i.id !== id);
        return;
      }
      const ligne = state.items.find((i) => i.id === id);
      if (ligne) {
        ligne.stock = stock;
        if (ligne.quantite > stock) {
          ligne.quantite = stock;
        }
      }
    },
    retirerPromo(state) {
      state.promo = null;
      state.promoStatut = "idle";
      state.promoErreur = null;
    },
    viderPanier() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(verifierCodePromo.pending, (state) => {
        state.promoStatut = "loading";
        state.promoErreur = null;
      })
      .addCase(verifierCodePromo.fulfilled, (state, action) => {
        state.promoStatut = "succeeded";
        state.promo = action.payload;
        state.promoErreur = null;
      })
      .addCase(verifierCodePromo.rejected, (state, action) => {
        state.promoStatut = "failed";
        state.promo = null;
        state.promoErreur = action.payload ?? action.error.message;
      });
  },
});

export const {
  ajouterAuPanier,
  changerQuantite,
  retirerDuPanier,
  ajusterStockLigne,
  retirerPromo,
  viderPanier,
} = cartSlice.actions;

export default cartSlice.reducer;
