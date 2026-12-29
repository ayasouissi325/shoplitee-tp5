import { useState, useEffect } from "react";
import { Button, Input, Select } from "../../components/ui";
import { dirhamsVersCentimes } from "../../utils/formatPrix";
import styles from "./Admin.module.css";

export default function ProductForm({
  initial,
  categories = [],
  onSubmit,
  onAnnuler,
  loading = false,
}) {
  const [form, setForm] = useState({
    titre: "",
    categoryId: categories[0]?.id ?? 1,
    description: "",
    prixDirhams: "",
    stock: "0",
    imageUrl: "",
  });
  const [erreurs, setErreurs] = useState({});

  useEffect(() => {
    if (initial) {
      setForm({
        titre: initial.titre ?? "",
        categoryId: initial.categoryId ?? 1,
        description: initial.description ?? "",
        prixDirhams:
          initial.prix !== undefined ? (initial.prix / 100).toFixed(2).replace(".", ",") : "",
        stock: String(initial.stock ?? 0),
        imageUrl: initial.images?.[0] ?? "",
      });
    }
  }, [initial]);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!form.titre.trim()) errs.titre = "Le titre est obligatoire.";
    const prixCentimes = dirhamsVersCentimes(form.prixDirhams);
    if (!Number.isFinite(prixCentimes) || prixCentimes <= 0) {
      errs.prixDirhams = "Le prix doit être supérieur à 0 (ex : 249,90).";
    }
    const stockNum = Number(form.stock);
    if (!Number.isInteger(stockNum) || stockNum < 0) {
      errs.stock = "Le stock doit être un nombre entier ≥ 0.";
    }
    setErreurs(errs);
    if (Object.keys(errs).length > 0) return;

    const image =
      form.imageUrl.trim() ||
      `https://picsum.photos/seed/shoplite-prod-${Date.now()}/600/600`;

    onSubmit({
      titre: form.titre.trim(),
      categoryId: Number(form.categoryId),
      description: form.description.trim() || "Produit artisanal marocain.",
      prix: prixCentimes,
      stock: stockNum,
      images: [image],
    });
  }

  return (
    <form onSubmit={handleSubmit} className={styles.formCard} noValidate>
      <Input
        label="Titre du produit"
        name="titre"
        value={form.titre}
        onChange={handleChange}
        error={erreurs.titre}
        placeholder="Ex : Lampe en laiton ciselé"
      />

      <div className={styles.formRow2}>
        <Select
          label="Catégorie"
          name="categoryId"
          value={form.categoryId}
          onChange={handleChange}
          options={categories.map((c) => ({ value: c.id, label: c.nom }))}
        />
        <Input
          label="Prix (en dirhams, ex : 249,90)"
          name="prixDirhams"
          value={form.prixDirhams}
          onChange={handleChange}
          error={erreurs.prixDirhams}
          placeholder="249,90"
        />
      </div>

      <div className={styles.formRow2}>
        <Input
          label="Stock disponible"
          name="stock"
          type="number"
          min="0"
          step="1"
          value={form.stock}
          onChange={handleChange}
          error={erreurs.stock}
        />
        <Input
          label="URL de l'image principale"
          name="imageUrl"
          value={form.imageUrl}
          onChange={handleChange}
          placeholder="https://..."
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}>
        <label htmlFor="description" style={{ fontSize: "var(--font-size-sm)", fontWeight: 500 }}>
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          className={styles.textarea}
          placeholder="Décrivez le savoir-faire, la matière, les dimensions…"
        />
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", gap: "var(--space-3)" }}>
        <Button variant="ghost" onClick={onAnnuler} disabled={loading}>
          Annuler
        </Button>
        <Button type="submit" loading={loading}>
          {initial ? "Enregistrer les modifications" : "Créer le produit"}
        </Button>
      </div>
    </form>
  );
}
