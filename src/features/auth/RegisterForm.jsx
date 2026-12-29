import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { register, effacerErreurAuth } from "./authSlice";
import { Button, Input } from "../../components/ui";
import { estEmailValide } from "../../utils/validation";
import styles from "./Auth.module.css";

export default function RegisterForm({ onSucces }) {
  const dispatch = useDispatch();
  const { statut, erreur } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    nom: "",
    email: "",
    password: "",
    confirmation: "",
  });
  const [erreurs, setErreurs] = useState({});

  useEffect(() => {
    return () => {
      dispatch(effacerErreurAuth());
    };
  }, [dispatch]);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (form.nom.trim().length < 2) {
      errs.nom = "Le nom complet doit contenir au moins 2 caractères.";
    }
    if (!estEmailValide(form.email)) {
      errs.email = "Adresse e-mail invalide.";
    }
    if (form.password.length < 8) {
      errs.password = "Le mot de passe doit contenir au moins 8 caractères.";
    }
    if (form.confirmation !== form.password) {
      errs.confirmation = "Les mots de passe ne correspondent pas.";
    }

    setErreurs(errs);
    if (Object.keys(errs).length > 0) return;

    const action = await dispatch(
      register({
        nom: form.nom,
        email: form.email,
        password: form.password,
      })
    );
    if (register.fulfilled.match(action)) {
      onSucces?.(action.payload);
    }
  }

  return (
    <div className={styles.card}>
      <h1>Inscription</h1>
      <p style={{ color: "var(--color-text-secondary)", fontSize: "var(--font-size-sm)" }}>
        Créez votre compte client en quelques secondes.
      </p>

      {erreur && (
        <div className={styles.serverError} role="alert">
          {erreur}
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <Input
          label="Nom complet"
          name="nom"
          value={form.nom}
          onChange={handleChange}
          error={erreurs.nom}
          placeholder="Ex : Salma Benali"
          autoComplete="name"
        />
        <Input
          label="Adresse e-mail"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          error={erreurs.email}
          placeholder="exemple@domaine.ma"
          autoComplete="email"
        />
        <Input
          label="Mot de passe"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          error={erreurs.password}
          placeholder="8 caractères minimum"
          autoComplete="new-password"
        />
        <Input
          label="Confirmer le mot de passe"
          name="confirmation"
          type="password"
          value={form.confirmation}
          onChange={handleChange}
          error={erreurs.confirmation}
          placeholder="Répétez le mot de passe"
          autoComplete="new-password"
        />
        <Button type="submit" size="lg" fullWidth loading={statut === "loading"}>
          Créer mon compte
        </Button>
      </form>

      <p className={styles.footerLink}>
        Déjà inscrit ? <Link to="/connexion">Se connecter</Link>
      </p>
    </div>
  );
}
