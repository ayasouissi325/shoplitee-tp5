import { NavLink } from "react-router-dom";
import styles from "./Admin.module.css";

export default function AdminNav() {
  const cls = ({ isActive }) =>
    `${styles.adminTab} ${isActive ? styles.adminTabActive : ""}`;

  return (
    <nav className={styles.navBar} aria-label="Navigation administration">
      <NavLink to="/admin" end className={cls}>
        Tableau de bord
      </NavLink>
      <NavLink to="/admin/produits" className={cls}>
        Produits
      </NavLink>
      <NavLink to="/admin/commandes" className={cls}>
        Commandes
      </NavLink>
    </nav>
  );
}
