import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import SearchBar from "./SearchBar";
import CartIcon from "./CartIcon";
import UserMenu from "./UserMenu";
import { HeartIcon, MenuIcon, CloseIcon } from "../ui/Icons";
import styles from "./Layout.module.css";

export default function Header() {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const favorisCount = useSelector((state) => state.favorites.items.length);

  const linkClass = ({ isActive }) =>
    `${styles.navLink} ${isActive ? styles.activeLink : ""}`;

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.burgerBtn}`}
            onClick={() => setMenuOuvert((v) => !v)}
            aria-label={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOuvert}
          >
            {menuOuvert ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
          <Link to="/" className={styles.logo} onClick={() => setMenuOuvert(false)}>
            <span>ShopLite</span>
            <span className={styles.logoDot} aria-hidden="true" />
          </Link>
        </div>

        <SearchBar />

        <nav className={styles.nav} aria-label="Navigation principale">
          <NavLink to="/" end className={linkClass}>
            Accueil
          </NavLink>
          <NavLink to="/produits" className={linkClass}>
            Catalogue
          </NavLink>
          <NavLink to="/panier" className={linkClass}>
            Panier
          </NavLink>
        </nav>

        <div className={styles.actions}>
          <Link
            to="/favoris"
            className={styles.iconBtn}
            aria-label={`Favoris (${favorisCount})`}
          >
            <HeartIcon size={20} />
            {favorisCount > 0 && (
              <span className={styles.badgeCount} style={{ backgroundColor: "var(--color-primary)" }}>
                {favorisCount}
              </span>
            )}
          </Link>
          <UserMenu />
          <CartIcon />
        </div>
      </div>

      {menuOuvert && (
        <div className={`container ${styles.mobileMenu}`}>
          <SearchBar mobile onSubmitDone={() => setMenuOuvert(false)} />
          <nav className={styles.mobileLinks} aria-label="Navigation mobile">
            <NavLink to="/" end className={linkClass} onClick={() => setMenuOuvert(false)}>
              Accueil
            </NavLink>
            <NavLink to="/produits" className={linkClass} onClick={() => setMenuOuvert(false)}>
              Catalogue
            </NavLink>
            <NavLink to="/favoris" className={linkClass} onClick={() => setMenuOuvert(false)}>
              Favoris ({favorisCount})
            </NavLink>
            <NavLink to="/panier" className={linkClass} onClick={() => setMenuOuvert(false)}>
              Panier
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
