import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";
import productsReducer from "../features/products/productsSlice";
import authReducer from "../features/auth/authSlice";
import ordersReducer from "../features/orders/ordersSlice";
import favoritesReducer from "../features/favorites/favoritesSlice";
import uiReducer from "../features/ui/uiSlice";

const CLE = "shoplite";

function chargerEtat() {
  try {
    const brut = localStorage.getItem(CLE);
    if (!brut) return undefined;
    const parsed = JSON.parse(brut);
    if (!parsed || typeof parsed !== "object") return undefined;

    const preloaded = {};
    if (parsed.cart && Array.isArray(parsed.cart.items)) {
      preloaded.cart = {
        items: parsed.cart.items,
        promo: parsed.cart.promo ?? null,
        promoStatut: "idle",
        promoErreur: null,
      };
    }
    if (parsed.auth && parsed.auth.user) {
      const { password: _password, ...safeUser } = parsed.auth.user;
      preloaded.auth = {
        user: safeUser,
        statut: "idle",
        erreur: null,
      };
    }
    if (parsed.favorites && Array.isArray(parsed.favorites.items)) {
      preloaded.favorites = {
        items: parsed.favorites.items,
      };
    }
    return preloaded;
  } catch {
    return undefined; // JSON corrompu : retour aux états initiaux sans planter
  }
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
    auth: authReducer,
    orders: ordersReducer,
    favorites: favoritesReducer,
    ui: uiReducer,
  },
  preloadedState: chargerEtat(),
});

let precedent;
store.subscribe(() => {
  const { cart, auth, favorites } = store.getState();
  if (
    cart === precedent?.cart &&
    auth === precedent?.auth &&
    favorites === precedent?.favorites
  ) {
    return;
  }

  precedent = { cart, auth, favorites };

  try {
    const safeUser = auth.user
      ? (({ password: _password, ...rest }) => rest)(auth.user)
      : null;

    const etatASauvegarder = {
      cart: {
        items: cart.items,
        promo: cart.promo,
      },
      auth: {
        user: safeUser,
      },
      favorites: {
        items: favorites.items,
      },
    };
    localStorage.setItem(CLE, JSON.stringify(etatASauvegarder));
  } catch {
    // Ignore si le stockage est plein ou indisponible
  }
});
