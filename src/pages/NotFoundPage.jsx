import { Link } from "react-router-dom";
import { Button, EmptyState } from "../components/ui";
import { usePageTitle } from "../utils/usePageTitle";

export default function NotFoundPage() {
  usePageTitle("Page introuvable");

  return (
    <div className="container">
      <EmptyState
        titre="404 — Page introuvable"
        message="La page que vous cherchez n'existe pas ou a été déplacée."
        action={
          <Link to="/" style={{ textDecoration: "none" }}>
            <Button size="lg">Retour à l'accueil</Button>
          </Link>
        }
      />
    </div>
  );
}
