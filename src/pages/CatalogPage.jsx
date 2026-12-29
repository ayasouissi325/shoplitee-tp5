import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchProduits, PAR_PAGE } from "../features/products/productsSlice";
import ProductFilters from "../features/products/ProductFilters";
import ProductGrid from "../features/products/ProductGrid";
import SortSelect from "../features/products/SortSelect";
import { Button, EmptyState, ErrorMessage, Pagination } from "../components/ui";
import { FilterIcon, CloseIcon } from "../components/ui/Icons";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

export default function CatalogPage() {
  usePageTitle("Catalogue");
  const [params, setParams] = useSearchParams();
  const dispatch = useDispatch();
  const { items, total, statut, erreur } = useSelector((state) => state.products);
  const [filtresMobilesOuverts, setFiltresMobilesOuverts] = useState(false);

  const q = params.get("q") ?? "";
  const cat = params.get("cat") ?? "";
  const tri = params.get("tri") ?? "";
  const prixMin = params.get("prixMin") ?? "";
  const prixMax = params.get("prixMax") ?? "";
  const noteMin = params.get("noteMin") ?? "";
  const enStock = params.get("enStock") === "1";
  const page = Math.max(1, Number(params.get("page") ?? 1));

  useEffect(() => {
    const promesse = dispatch(
      fetchProduits({ q, cat, tri, page, prixMin, prixMax, noteMin, enStock })
    );
    return () => promesse.abort();
  }, [dispatch, q, cat, tri, page, prixMin, prixMax, noteMin, enStock]);

  function handleTriChange(nouveauTri) {
    const next = new URLSearchParams(params);
    if (nouveauTri) next.set("tri", nouveauTri);
    else next.delete("tri");
    next.set("page", "1");
    setParams(next);
  }

  function handlePageChange(nouvellePage) {
    const next = new URLSearchParams(params);
    next.set("page", String(nouvellePage));
    setParams(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function reinitialiserFiltres() {
    setParams(new URLSearchParams());
  }

  const totalPages = Math.max(1, Math.ceil(total / PAR_PAGE));

  return (
    <div className="container">
      <nav className={styles.breadcrumb} aria-label="Fil d'Ariane">
        <Link to="/">Accueil</Link>
        <span>/</span>
        <span>Produits</span>
      </nav>

      <div className={styles.catalogLayout}>
        <div className={styles.desktopFilters}>
          <ProductFilters />
        </div>

        <div>
          <div className={styles.toolbar}>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
              <Button
                variant="secondary"
                size="sm"
                className={styles.mobileFilterBtn}
                onClick={() => setFiltresMobilesOuverts(true)}
              >
                <FilterIcon size={16} /> Filtres
              </Button>
              <span style={{ fontWeight: 700, fontSize: "var(--font-size-md)" }}>
                {statut === "loading"
                  ? "Chargement…"
                  : `${total} produit${total > 1 ? "s" : ""}`}
                {q ? ` pour « ${q} »` : ""}
              </span>
            </div>

            <SortSelect value={tri} onChange={handleTriChange} />
          </div>

          {statut === "failed" ? (
            <ErrorMessage
              message={erreur}
              onRetry={() =>
                dispatch(
                  fetchProduits({
                    q,
                    cat,
                    tri,
                    page,
                    prixMin,
                    prixMax,
                    noteMin,
                    enStock,
                  })
                )
              }
            />
          ) : statut === "succeeded" && items.length === 0 ? (
            <EmptyState
              titre="Aucun produit ne correspond"
              message="Essayez de modifier ou réinitialiser vos filtres de recherche."
              action={
                <Button onClick={reinitialiserFiltres}>
                  Réinitialiser les filtres
                </Button>
              }
            />
          ) : (
            <>
              <ProductGrid
                produits={items}
                chargement={statut === "loading"}
                skeletonCount={12}
              />
              {statut === "succeeded" && (
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  onChange={handlePageChange}
                />
              )}
            </>
          )}
        </div>
      </div>

      {/* Panneau latéral de filtres sur mobile (SL-403) */}
      {filtresMobilesOuverts && (
        <div
          className={styles.filterDrawerBackdrop}
          onClick={(e) => {
            if (e.target === e.currentTarget) setFiltresMobilesOuverts(false);
          }}
        >
          <div className={styles.filterDrawerPanel} role="dialog" aria-modal="true" aria-label="Filtres">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong>Filtrer les produits</strong>
              <button
                type="button"
                aria-label="Fermer les filtres"
                style={{ border: "none", background: "transparent", padding: "4px" }}
                onClick={() => setFiltresMobilesOuverts(false)}
              >
                <CloseIcon size={20} />
              </button>
            </div>
            <ProductFilters onFilterApplied={() => setFiltresMobilesOuverts(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
