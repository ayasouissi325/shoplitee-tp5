import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { login, effacerErreurAuth } from "./authSlice";
import { Button, Input } from "../../components/ui";
import { estEmailValide } from "../../utils/validation";
import styles from "./Auth.module.css";

export default function LoginForm({ onSucces }) {
  const dispatch = useDispatch();
  const { statut, erreur } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erreurs, setErreurs] = useState({});

  useEffect(() => {
    return () => {
      dispatch(effacerErreurAuth());
    };
  }, [dispatch]);

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!estEmailValide(email)) errs.email = "Adresse e-mail invalide.";
    if (!password) errs.password = "Le mot de passe est obligatoire.";
    setErreurs(errs);
    if (Object.keys(errs).length > 0) return;

    const action = await dispatch(login({ email, password }));
    if (login.fulfilled.match(action)) {
      onSucces?.(action.payload);
    }
  }

  return (
    <div className={styles.card}>
      <h1>Connexion</h1>
      <p style={{ color: "var(--color-text-secondary)", fontSize: "var(--font-size-sm)" }}>
        Accédez à votre compte ShopLite pour commander et suivre vos achats.
      </p>

      {erreur && (
        <div className={styles.serverError} role="alert">
          {erreur}
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <Input
          label="Adresse e-mail"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={erreurs.email}
          placeholder="salma@exemple.ma"
          autoComplete="email"
        />
        <Input
          label="Mot de passe"
          name="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={erreurs.password}
          placeholder="••••••••"
          autoComplete="current-password"
        />
        <Button type="submit" size="lg" fullWidth loading={statut === "loading"}>
          Se connecter
        </Button>
      </form>

      <div className={styles.helper}>
        <strong>Comptes de test :</strong>
        <br />
        Client : <code>salma@exemple.ma</code> / <code>client1234</code>
        <br />
        Admin : <code>admin@shoplite.ma</code> / <code>admin1234</code>
      </div>

      <p className={styles.footerLink}>
        Pas encore de compte ? <Link to="/inscription">Créer un compte</Link>
      </p>
    </div>
  );
}
