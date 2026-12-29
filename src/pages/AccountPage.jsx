import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { updateProfil, logout } from "../features/auth/authSlice";
import { afficherToast } from "../features/ui/uiSlice";
import { Button, Input, Badge } from "../components/ui";
import { estEmailValide } from "../utils/validation";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

export default function AccountPage() {
  usePageTitle("Mon compte");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, statut } = useSelector((state) => state.auth);

  const [nom, setNom] = useState(user?.nom ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [erreurs, setErreurs] = useState({});

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (nom.trim().length < 2) errs.nom = "Nom trop court.";
    if (!estEmailValide(email)) errs.email = "Adresse e-mail invalide.";
    setErreurs(errs);
    if (Object.keys(errs).length > 0) return;

    const action = await dispatch(updateProfil({ id: user.id, nom, email }));
    if (updateProfil.fulfilled.match(action)) {
      dispatch(afficherToast({ type: "succes", message: "Profil mis à jour." }));
    }
  }

  function handleLogout() {
    dispatch(logout());
    dispatch(afficherToast({ type: "info", message: "Vous êtes déconnecté." }));
    navigate("/");
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: "var(--space-6)" }}>Mon compte</h1>

      <div className={styles.cardBox}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>Informations personnelles</h2>
          <Badge color={user?.role === "admin" ? "alertSoft" : "primary"}>
            {user?.role === "admin" ? "Administrateur" : "Client"}
          </Badge>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
          <Input
            label="Nom complet"
            name="nom"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            error={erreurs.nom}
          />
          <Input
            label="Adresse e-mail"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={erreurs.email}
          />
          <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap" }}>
            <Button type="submit" loading={statut === "loading"}>
              Enregistrer
            </Button>
            <Link to="/compte/commandes" style={{ textDecoration: "none" }}>
              <Button variant="secondary">Mes commandes</Button>
            </Link>
            <Button variant="danger" onClick={handleLogout}>
              Déconnexion
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
