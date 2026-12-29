import { Badge } from "../../components/ui";

const STATUT_MAP = {
  en_attente: { label: "En attente", color: "warning" },
  expediee: { label: "Expédiée", color: "primary" },
  livree: { label: "Livrée", color: "success" },
  annulee: { label: "Annulée", color: "alertSoft" },
};

export const STATUTS_COMMANDES = [
  { value: "en_attente", label: "En attente" },
  { value: "expediee", label: "Expédiée" },
  { value: "livree", label: "Livrée" },
  { value: "annulee", label: "Annulée" },
];

export default function OrderStatusBadge({ statut }) {
  const info = STATUT_MAP[statut] ?? { label: statut, color: "neutral" };
  return <Badge color={info.color}>{info.label}</Badge>;
}
