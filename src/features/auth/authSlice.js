import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { requete } from "../../app/api";

function nettoyerUtilisateur(user) {
  if (!user) return null;
  const { password: _password, ...sansMotDePasse } = user;
  return sansMotDePasse;
}

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const { donnees } = await requete(
        `/users?email=${encodeURIComponent(String(email).trim().toLowerCase())}`
      );
      const user = donnees.find(
        (u) =>
          u.email.toLowerCase() === String(email).trim().toLowerCase() &&
          u.password === password
      );
      if (!user) {
        return rejectWithValue("Email ou mot de passe incorrect");
      }
      return nettoyerUtilisateur(user);
    } catch (e) {
      return rejectWithValue(e.message || "Erreur de connexion");
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async ({ nom, email, password }, { rejectWithValue }) => {
    const emailPropre = String(email).trim().toLowerCase();
    try {
      const { donnees: existants } = await requete(
        `/users?email=${encodeURIComponent(emailPropre)}`
      );
      if (existants.length > 0) {
        return rejectWithValue("Un compte existe déjà avec cet e-mail.");
      }

      const { donnees: cree } = await requete("/users", {
        method: "POST",
        body: JSON.stringify({
          nom: nom.trim(),
          email: emailPropre,
          password,
          role: "client",
        }),
      });
      return nettoyerUtilisateur(cree);
    } catch (e) {
      return rejectWithValue(e.message || "Impossible de créer le compte.");
    }
  }
);

export const updateProfil = createAsyncThunk(
  "auth/updateProfil",
  async ({ id, nom, email }, { rejectWithValue }) => {
    try {
      const { donnees } = await requete(`/users/${id}`, {
        method: "PATCH",
        body: JSON.stringify({
          nom: nom.trim(),
          email: email.trim().toLowerCase(),
        }),
      });
      return nettoyerUtilisateur(donnees);
    } catch (e) {
      return rejectWithValue(e.message || "Impossible de mettre à jour le profil.");
    }
  }
);

const initialState = {
  user: null,
  statut: "idle",
  erreur: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.statut = "idle";
      state.erreur = null;
    },
    effacerErreurAuth(state) {
      state.erreur = null;
      if (state.statut === "failed") state.statut = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.user = action.payload;
        state.erreur = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })
      .addCase(register.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.user = action.payload;
        state.erreur = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })
      .addCase(updateProfil.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(updateProfil.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.user = action.payload;
        state.erreur = null;
      })
      .addCase(updateProfil.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      });
  },
});

export const { logout, effacerErreurAuth } = authSlice.actions;
export default authSlice.reducer;
