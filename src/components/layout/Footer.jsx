import { Link } from "react-router-dom";
import styles from "./Layout.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          <div>
            <p className={styles.footerTitle}>ShopLite — Coopérative d'Artisans</p>
            <p className={styles.footerText}>
              Boutique en ligne de produits artisanaux marocains : maroquinerie,
              céramique, textile et cosmétiques naturels. Livraison gratuite dès
              500,00 MAD.
            </p>
          </div>

          <div>
            <p className={styles.footerTitle}>Catégories</p>
            <ul className={styles.footerList}>
              <li><Link to="/produits?cat=1">Maroquinerie</Link></li>
              <li><Link to="/produits?cat=2">Céramique</Link></li>
              <li><Link to="/produits?cat=3">Textile</Link></li>
              <li><Link to="/produits?cat=4">Cosmétiques</Link></li>
            </ul>
          </div>

          <div>
            <p className={styles.footerTitle}>Espace client</p>
            <ul className={styles.footerList}>
              <li><Link to="/panier">Mon panier</Link></li>
              <li><Link to="/favoris">Mes favoris</Link></li>
              <li><Link to="/compte">Mon compte</Link></li>
              <li><Link to="/compte/commandes">Mes commandes</Link></li>
            </ul>
          </div>

          <div>
            <p className={styles.footerTitle}>À propos du projet</p>
            <ul className={styles.footerList}>
              <li><Link to="/produits">Tout le catalogue</Link></li>
              <li><Link to="/dev/ui">Bibliothèque UI (/dev/ui)</Link></li>
              <li><span className={styles.footerText}>TP React & Redux Toolkit</span></li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} ShopLite — Projet pédagogique Dev Full Stack (CMC).</span>
          <span>Paiements simulés · Back-end json-server</span>
        </div>
      </div>
    </footer>
  );
}
