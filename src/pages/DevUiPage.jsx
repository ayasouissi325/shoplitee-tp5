import { useState } from "react";
import {
  Badge,
  Button,
  ConfirmDialog,
  EmptyState,
  ErrorMessage,
  Input,
  Modal,
  Pagination,
  Price,
  QuantitySelector,
  RatingStars,
  Select,
  Skeleton,
  Spinner,
  Stepper,
} from "../components/ui";
import { usePageTitle } from "../utils/usePageTitle";

export default function DevUiPage() {
  usePageTitle("Bibliothèque UI (/dev/ui)");
  const [qte, setQte] = useState(2);
  const [page, setPage] = useState(2);
  const [modalOuverte, setModalOuverte] = useState(false);
  const [confirmOuvert, setConfirmOuvert] = useState(false);

  return (
    <div className="container" style={{ display: "flex", flexDirection: "column", gap: "var(--space-8)" }}>
      <div>
        <h1>Bibliothèque de composants UI — /dev/ui</h1>
        <p style={{ color: "var(--color-text-secondary)" }}>
          Tous les composants génériques de <code>src/components/ui</code> (sans Redux ni routeur).
        </p>
      </div>

      <section style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
        <h2>Button</h2>
        <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap", alignItems: "center" }}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", maxWidth: 420 }}>
        <h2>Input & Select</h2>
        <Input label="Champ normal" placeholder="Saisir un texte" />
        <Input label="Champ en erreur" value="abc" onChange={() => {}} error="Format invalide." />
        <Select
          label="Sélection"
          options={[
            { value: "1", label: "Maroquinerie" },
            { value: "2", label: "Céramique" },
          ]}
        />
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
        <h2>Badge, Price, RatingStars, QuantitySelector</h2>
        <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap", alignItems: "center" }}>
          <Badge color="primary">Primary</Badge>
          <Badge color="alert">Rupture</Badge>
          <Badge color="success">Livrée</Badge>
          <Badge color="warning">En attente</Badge>
          <Badge color="neutral">Neutre</Badge>
        </div>
        <div style={{ display: "flex", gap: "var(--space-4)", alignItems: "center", flexWrap: "wrap" }}>
          <Price centimes={24900} size="lg" />
          <Price centimes={34900} barre />
          <RatingStars note={4.5} nbAvis={38} showValue />
          <RatingStars note={3.2} nbAvis={12} />
          <QuantitySelector value={qte} min={1} max={5} onChange={setQte} />
        </div>
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
        <h2>Stepper & Pagination</h2>
        <Stepper etapes={["Livraison", "Paiement", "Vérification"]} etapeCourante={1} />
        <Pagination page={page} totalPages={5} onChange={setPage} />
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
        <h2>Spinner, Skeleton, EmptyState, ErrorMessage</h2>
        <div style={{ display: "flex", gap: "var(--space-4)", alignItems: "center" }}>
          <Spinner taille="sm" />
          <Spinner taille="md" />
          <Spinner taille="lg" />
        </div>
        <Skeleton lignes={3} hauteur="14px" />
        <EmptyState titre="Panier vide" message="Aucun article sélectionné." />
        <ErrorMessage message="Impossible de contacter le serveur." onRetry={() => {}} />
      </section>

      <section style={{ display: "flex", gap: "var(--space-3)" }}>
        <Button onClick={() => setModalOuverte(true)}>Ouvrir Modal</Button>
        <Button variant="danger" onClick={() => setConfirmOuvert(true)}>
          Ouvrir ConfirmDialog
        </Button>
        <Modal ouverte={modalOuverte} titre="Exemple de modale" onFermer={() => setModalOuverte(false)}>
          <p>Appuyez sur Échap ou cliquez en dehors pour fermer cette fenêtre accessible.</p>
        </Modal>
        <ConfirmDialog
          ouverte={confirmOuvert}
          message="Êtes-vous sûr de vouloir supprimer cet élément ?"
          onAnnuler={() => setConfirmOuvert(false)}
          onConfirmer={() => setConfirmOuvert(false)}
        />
      </section>
    </div>
  );
}
