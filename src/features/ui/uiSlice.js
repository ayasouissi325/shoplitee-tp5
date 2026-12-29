import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  toasts: [],
  cartDrawerOuvert: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    afficherToast: {
      reducer(state, action) {
        state.toasts.push(action.payload);
      },
      prepare({ type = "info", message }) {
        return {
          payload: {
            id: nanoid(),
            type,
            message,
          },
        };
      },
    },
    supprimerToast(state, action) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
    ouvrirCartDrawer(state) {
      state.cartDrawerOuvert = true;
    },
    fermerCartDrawer(state) {
      state.cartDrawerOuvert = false;
    },
    basculerCartDrawer(state) {
      state.cartDrawerOuvert = !state.cartDrawerOuvert;
    },
  },
});

export const {
  afficherToast,
  supprimerToast,
  ouvrirCartDrawer,
  fermerCartDrawer,
  basculerCartDrawer,
} = uiSlice.actions;

export default uiSlice.reducer;
