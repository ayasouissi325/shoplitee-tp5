import { createSlice, createAsyncThunk, createSelector } from "@reduxjs/toolkit";
import { requete } from "../../app/api";

export const PAR_PAGE = 12;

export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const { donnees } = await requete("/categories");
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const fetchProduits = createAsyncThunk(
  "products/fetchProduits",
  async (
    {
      q = "",
      cat = "",
      tri = "",
      page = 1,
      prixMin = "",
      prixMax = "",
      noteMin = "",
      enStock = false,
    } = {},
    { signal, rejectWithValue }
  ) => {
    const p = new URLSearchParams({ _page: String(page), _limit: String(PAR_PAGE) });
    if (q) p.set("q", q);
    if (cat) p.set("categoryId", cat);
    if (prixMin !== "" && Number(prixMin) > 0) {
      p.set("prix_gte", String(Math.round(Number(prixMin) * 100)));
    }
    if (prixMax !== "" && Number(prixMax) > 0) {
      p.set("prix_lte", String(Math.round(Number(prixMax) * 100)));
    }
    if (noteMin !== "" && Number(noteMin) > 0) {
      p.set("note_gte", String(noteMin));
    }
    if (enStock) {
      p.set("stock_gte", "1");
    }

    if (tri === "prix_asc") {
      p.set("_sort", "prix");
      p.set("_order", "asc");
    } else if (tri === "prix_desc") {
      p.set("_sort", "prix");
      p.set("_order", "desc");
    } else if (tri === "note_desc") {
      p.set("_sort", "note");
      p.set("_order", "desc");
    } else if (tri === "nouveautes") {
      p.set("_sort", "creeLe");
      p.set("_order", "desc");
    }

    try {
      const { donnees, total } = await requete(`/products?${p}`, { signal });
      return { items: donnees, total };
    } catch (e) {
      if (e.name === "AbortError") throw e;
      return rejectWithValue(e.message);
    }
  }
);

export const fetchProduitParId = createAsyncThunk(
  "products/fetchProduitParId",
  async (id, { signal, rejectWithValue }) => {
    try {
      const { donnees } = await requete(`/products/${id}`, { signal });
      return donnees;
    } catch (e) {
      if (e.name === "AbortError") throw e;
      return rejectWithValue(
        e.message.includes("404") ? "Produit introuvable" : e.message
      );
    }
  }
);

export const fetchProduitsAccueil = createAsyncThunk(
  "products/fetchProduitsAccueil",
  async (_, { rejectWithValue }) => {
    try {
      const [topRes, newRes] = await Promise.all([
        requete("/products?_sort=note&_order=desc&_limit=8"),
        requete("/products?_sort=creeLe&_order=desc&_limit=4"),
      ]);
      return {
        mieuxNotes: topRes.donnees,
        nouveautes: newRes.donnees,
      };
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const fetchProduitsSimilaires = createAsyncThunk(
  "products/fetchProduitsSimilaires",
  async ({ categoryId, exclureId }, { rejectWithValue }) => {
    try {
      const { donnees } = await requete(
        `/products?categoryId=${categoryId}&_limit=8`
      );
      return donnees.filter((p) => String(p.id) !== String(exclureId)).slice(0, 4);
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const fetchTousProduits = createAsyncThunk(
  "products/fetchTousProduits",
  async (_, { rejectWithValue }) => {
    try {
      const { donnees } = await requete("/products?_sort=id&_order=desc");
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const creerProduit = createAsyncThunk(
  "products/creerProduit",
  async (payload, { rejectWithValue }) => {
    try {
      const nouveau = {
        ...payload,
        note: payload.note ?? 4.5,
        nbAvis: payload.nbAvis ?? 0,
        creeLe: new Date().toISOString().slice(0, 10),
      };
      const { donnees } = await requete("/products", {
        method: "POST",
        body: JSON.stringify(nouveau),
      });
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const modifierProduit = createAsyncThunk(
  "products/modifierProduit",
  async ({ id, modifications }, { rejectWithValue }) => {
    try {
      const { donnees } = await requete(`/products/${id}`, {
        method: "PATCH",
        body: JSON.stringify(modifications),
      });
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const supprimerProduit = createAsyncThunk(
  "products/supprimerProduit",
  async (id, { rejectWithValue }) => {
    try {
      await requete(`/products/${id}`, { method: "DELETE" });
      return id;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

const initialState = {
  items: [],
  total: 0,
  statut: "idle",
  erreur: null,

  categories: [],
  categoriesStatut: "idle",

  produitActuel: null,
  produitActuelStatut: "idle",
  produitActuelErreur: null,

  similaires: [],
  similairesStatut: "idle",

  mieuxNotes: [],
  nouveautes: [],
  accueilStatut: "idle",
  accueilErreur: null,

  tous: [],
  tousStatut: "idle",
  tousErreur: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    reinitialiserProduitActuel(state) {
      state.produitActuel = null;
      state.produitActuelStatut = "idle";
      state.produitActuelErreur = null;
    },
  },
  extraReducers: (builder) => {
    builder
      /* Categories */
      .addCase(fetchCategories.pending, (state) => {
        state.categoriesStatut = "loading";
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoriesStatut = "succeeded";
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.categoriesStatut = "failed";
      })

      /* Catalogue paginé */
      .addCase(fetchProduits.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(fetchProduits.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.items = action.payload.items;
        state.total = action.payload.total;
      })
      .addCase(fetchProduits.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })

      /* Fiche produit */
      .addCase(fetchProduitParId.pending, (state) => {
        state.produitActuelStatut = "loading";
        state.produitActuelErreur = null;
      })
      .addCase(fetchProduitParId.fulfilled, (state, action) => {
        state.produitActuelStatut = "succeeded";
        state.produitActuel = action.payload;
      })
      .addCase(fetchProduitParId.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.produitActuelStatut = "failed";
        state.produitActuel = null;
        state.produitActuelErreur = action.payload ?? action.error.message;
      })

      /* Similaires */
      .addCase(fetchProduitsSimilaires.pending, (state) => {
        state.similairesStatut = "loading";
      })
      .addCase(fetchProduitsSimilaires.fulfilled, (state, action) => {
        state.similairesStatut = "succeeded";
        state.similaires = action.payload;
      })
      .addCase(fetchProduitsSimilaires.rejected, (state) => {
        state.similairesStatut = "failed";
      })

      /* Accueil */
      .addCase(fetchProduitsAccueil.pending, (state) => {
        state.accueilStatut = "loading";
        state.accueilErreur = null;
      })
      .addCase(fetchProduitsAccueil.fulfilled, (state, action) => {
        state.accueilStatut = "succeeded";
        state.mieuxNotes = action.payload.mieuxNotes;
        state.nouveautes = action.payload.nouveautes;
      })
      .addCase(fetchProduitsAccueil.rejected, (state, action) => {
        state.accueilStatut = "failed";
        state.accueilErreur = action.payload ?? action.error.message;
      })

      /* Tous (Admin) */
      .addCase(fetchTousProduits.pending, (state) => {
        state.tousStatut = "loading";
        state.tousErreur = null;
      })
      .addCase(fetchTousProduits.fulfilled, (state, action) => {
        state.tousStatut = "succeeded";
        state.tous = action.payload;
      })
      .addCase(fetchTousProduits.rejected, (state, action) => {
        state.tousStatut = "failed";
        state.tousErreur = action.payload ?? action.error.message;
      })

      /* CRUD Admin */
      .addCase(creerProduit.fulfilled, (state, action) => {
        state.tous.unshift(action.payload);
      })
      .addCase(modifierProduit.fulfilled, (state, action) => {
        const idx = state.tous.findIndex((p) => p.id === action.payload.id);
        if (idx !== -1) state.tous[idx] = action.payload;
        if (state.produitActuel?.id === action.payload.id) {
          state.produitActuel = action.payload;
        }
        const catIdx = state.items.findIndex((p) => p.id === action.payload.id);
        if (catIdx !== -1) state.items[catIdx] = action.payload;
      })
      .addCase(supprimerProduit.fulfilled, (state, action) => {
        state.tous = state.tous.filter((p) => p.id !== action.payload);
        state.items = state.items.filter((p) => p.id !== action.payload);
      });
  },
});

export const selectTousProduits = (state) => state.products.tous;
export const selectCategories = (state) => state.products.categories;
export const selectProduitsEnRupture = createSelector(
  [selectTousProduits],
  (produits) => produits.filter((p) => p.stock === 0)
);

export const { reinitialiserProduitActuel } = productsSlice.actions;
export default productsSlice.reducer;
