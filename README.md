# ShopLite — Boutique en ligne (React & Redux Toolkit)

Projet TP réalisé pour le module **React / Redux Toolkit** (2ᵉ année Développement Full Stack — CMC).
ShopLite est le front-end d'une boutique de coopérative d'artisans marocains (maroquinerie, céramique, textile, cosmétiques naturels), adossé à une API REST simulée par `json-server`.

---

## Installation et lancement

### 1. Installer les dépendances
```bash
npm install
```

### 2. Lancer l'API simulée (`json-server`, port 3001)
Dans un **premier terminal** :
```bash
npm run api
```
*(Utilise `db.json` avec `--delay 500` pour tester les états de chargement, squelettes et annulations de requêtes).*

### 3. Lancer le serveur de développement Vite
Dans un **deuxième terminal** :
```bash
npm run dev
```
Ouvrez ensuite l'URL affichée dans le terminal (par défaut `http://localhost:5173`).

### 4. Lancer les tests unitaires (Vitest)
```bash
npm test
```

### 5. Construire la version de production
```bash
npm run build
```

---

## Comptes de test

| Rôle | Email | Mot de passe |
| --- | --- | --- |
| **Client** | `salma@exemple.ma` | `client1234` |
| **Administrateur** | `admin@shoplite.ma` | `admin1234` |

### Codes promo de test
- `ETUDIANT10` → **−10 %** (actif)
- `BIENVENUE15` → **−15 %** (actif)
- `SOLDES30` → −30 % (inactif, permet de tester le message d'erreur)

---

## Tickets réalisés

### Sprint 1 — Fondations et catalogue
- **SL-101** : Routage complet React Router (`<Layout>`, `<Outlet>`, `NavLink`, titre dynamique de l'onglet, scroll-to-top, page 404).
- **SL-102** : Bibliothèque `src/components/ui/` générique sans Redux ni routeur (`Button`, `Input`, `Select`, `QuantitySelector`, `Badge`, `Price`, `RatingStars`, `Modal`, `ConfirmDialog`, `Spinner`, `Skeleton`, `EmptyState`, `ErrorMessage`, `Pagination`, `Stepper`) + page `/dev/ui`.
- **SL-103** : Store Redux, `productsSlice`, `fetchProduits`, grille responsive 1 → 2 → 3 → 4 colonnes, 12 squelettes pendant le chargement, pagination par `X-Total-Count`.
- **SL-104** : `SearchBar` globale, filtres (catégorie, prix min/max, note minimale, en stock), tri, état synchronisé dans l'URL (`useSearchParams`), annulation des requêtes (`promesse.abort()`).

### Sprint 2 — Fiche produit et panier
- **SL-201** : Fiche produit `/produits/:id` avec galerie miniatures, fil d'Ariane, stock dynamique, `QuantitySelector` borné au stock restant, 4 produits similaires, gestion propre de `/produits/9999`.
- **SL-202** : `cartSlice` (merge doublons, plafond stock, actions CRUD), sélecteurs mémorisés `createSelector` (`cartSelectors.js`), **14 tests unitaires Vitest** (`src/features/cart/cartSlice.test.js`).
- **SL-203** : Page `/panier`, confirmation de suppression (`ConfirmDialog`), `EmptyState`, thunk `verifierCodePromo`, message du seuil de livraison gratuite (500,00 MAD).
- **SL-204** : Badge `CartIcon` (`99+` max), `CartDrawer` latéral (fermeture Échap / backdrop), notifications `ToastContainer` empilables (3 s), `uiSlice` avec `nanoid`.
- **SL-205** : Persistance `localStorage` (`preloadedState` + `store.subscribe`, tolérant au JSON corrompu), `favoritesSlice` + page `/favoris` + « Tout ajouter au panier ».

### Sprint 3 — Compte client et commande
- **SL-301** : Inscription et connexion (`authSlice`, validation des champs, mot de passe jamais stocké dans Redux ni `localStorage`), déconnexion préservant le panier.
- **SL-302** : `ProtectedRoute` (mémorisation de `state.from`), `AdminRoute` (redirection + toast « Accès réservé »), redirection `/commande` → `/panier` si panier vide.
- **SL-303** : Tunnel de commande en 3 étapes (`Stepper`) : Livraison (ville, code postal 5 chiffres, téléphone marocain `0[5-7]XXXXXXXX`), Paiement (livraison ou carte validée par Luhn — jamais envoyée ni stockée), Vérification.
- **SL-304** : Thunk `passerCommande` (revérification serveur du stock, recopie des prix/titres, `POST /orders`, décrémentation `PATCH /products/:id`, vidage du panier, confirmation `/commande/confirmation/:id`).
- **SL-305** : Pages `/compte` (édition du profil) et `/compte/commandes` (`OrderCard` dépliable + bouton « Commander à nouveau »).

### Sprint 4 — Administration et finitions
- **SL-401** : CRUD produits admin (`/admin/produits`, `/admin/produits/nouveau`, `/admin/produits/:id`), `ProductTable` triable/filtrable, stock rouge si `< 5`, saisie prix en dirhams convertie en centimes.
- **SL-402** : Gestion des commandes (`/admin/commandes`, filtre statut, annulation avec remise en stock) et tableau de bord `/admin` avec 4 `StatCard` calculées par des sélecteurs d'agrégation.
- **SL-403** : Design responsive (375 px → desktop), menu burger mobile, panneau latéral de filtres sur mobile, accessibilité clavier/ARIA/skip-link et respect des contrastes WCAG.

---

## Choix techniques clés

- **Prix en centimes (entiers)** : tous les calculs monétaires (`sousTotal`, `livraison`, `remise`, `total`) sont effectués sur des entiers (ex : `24900` = `249,00 MAD`) afin d'éviter les erreurs de virgule flottante (`0.1 + 0.2 !== 0.3`). Le formatage n'a lieu qu'à l'affichage via `Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD" })`.
- **Aucune valeur dérivée stockée dans Redux** : nombre d'articles, sous-total, livraison, remise, total, chiffre d'affaires, panier moyen et produits en rupture sont tous calculés par des sélecteurs mémorisés (`createSelector`).
- **Séparation claire des responsabilités** :
  - `components/ui/` : composants purement présentationnels (props uniquement, ni Redux ni routeur).
  - `features/` : slices Redux, thunks, sélecteurs et composants métier par domaine.
  - `pages/` : assemblage des composants, lecture de l'URL et déclenchement des thunks.
- **Variables CSS & CSS Modules** : toutes les couleurs, typographies, espacements et rayons sont déclarés dans `src/styles/variables.css`. Aucune bibliothèque UI externe (ni MUI ni Bootstrap).
- **Sécurité pédagogique** : le mot de passe et les données de carte bancaire ne sont jamais stockés dans Redux ni dans `localStorage`.

---

## Explication du flux Redux (pour la soutenance)

Trajet complet d'un clic sur **« Ajouter »** dans une `ProductCard` :

1. **Composant (`ProductCard.jsx`)** : l'utilisateur clique sur `<Button onClick={handleAjouter}>`.
2. **Action & Dispatch** : le composant appelle `dispatch(ajouterAuPanier({ produit, quantite: 1 }))`, ce qui envoie l'action `{ type: "cart/ajouterAuPanier", payload: { produit, quantite: 1 } }` au store.
3. **Reducer (`cartSlice.js`)** : Redux exécute le reducer correspondant (via Immer) qui vérifie le stock, incrémente la quantité si le produit est déjà présent ou ajoute la nouvelle ligne.
4. **Store (`store.js`)** : le store remplace l'ancien état par le nouvel état immuable et déclenche `store.subscribe(...)`, qui persiste `{ cart, auth, favorites }` dans `localStorage`.
5. **Sélecteur (`cartSelectors.js`)** : `CartIcon` est abonné via `useSelector(selectNombreArticles)`. Le sélecteur mémorisé recalcule le total d'articles (`3 → 4`).
6. **Nouveau rendu** : React détecte que la valeur retournée par `selectNombreArticles` a changé et met à jour **uniquement** les composants concernés (le badge du `Header`, le `CartDrawer`, la `ProductCard` du produit ajouté).
