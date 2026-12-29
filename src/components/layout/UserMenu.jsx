import { useState, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../features/auth/authSlice";
import { afficherToast } from "../../features/ui/uiSlice";
import { UserIcon } from "../ui/Icons";
import styles from "./Layout.module.css";

export default function UserMenu() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [ouvert, setOuvert] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOuvert(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  if (!user) {
    return (
      <Link to="/connexion" className={styles.userTrigger}>
        <UserIcon size={16} />
        <span>Connexion</span>
      </Link>
    );
  }

  function handleLogout() {
    dispatch(logout());
    dispatch(afficherToast({ type: "info", message: "Vous êtes déconnecté." }));
    setOuvert(false);
    navigate("/");
  }

  return (
    <div className={styles.userMenu} ref={ref}>
      <button
        type="button"
        className={styles.userTrigger}
        onClick={() => setOuvert((v) => !v)}
        aria-expanded={ouvert}
        aria-haspopup="menu"
      >
        <UserIcon size={16} />
        <span>{user.nom}</span>
      </button>

      {ouvert && (
        <div className={styles.dropdown} role="menu">
          <Link to="/compte" className={styles.dropdownItem} role="menuitem" onClick={() => setOuvert(false)}>
            Mon compte
          </Link>
          <Link
            to="/compte/commandes"
            className={styles.dropdownItem}
            role="menuitem"
            onClick={() => setOuvert(false)}
          >
            Mes commandes
          </Link>
          <Link to="/favoris" className={styles.dropdownItem} role="menuitem" onClick={() => setOuvert(false)}>
            Mes favoris
          </Link>
          {user.role === "admin" && (
            <Link to="/admin" className={styles.dropdownItem} role="menuitem" onClick={() => setOuvert(false)}>
              Administration
            </Link>
          )}
          <button
            type="button"
            className={`${styles.dropdownItem} ${styles.dropdownDanger}`}
            role="menuitem"
            onClick={handleLogout}
          >
            Déconnexion
          </button>
        </div>
      )}
    </div>
  );
}
