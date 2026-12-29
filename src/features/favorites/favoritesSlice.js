import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavori(state, action) {
      const produit = action.payload;
      if (!produit?.id) return;
      const existe = state.items.some((i) => i.id === produit.id);
      if (existe) {
        state.items = state.items.filter((i) => i.id !== produit.id);
      } else {
        state.items.push(produit);
      }
    },
    retirerFavori(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    viderFavoris() {
      return initialState;
    },
  },
});

export const selectFavoris = (state) => state.favorites.items;
export const selectEstFavori = (id) => (state) =>
  state.favorites.items.some((i) => i.id === id);

export const { toggleFavori, retirerFavori, viderFavoris } =
  favoritesSlice.actions;
export default favoritesSlice.reducer;
