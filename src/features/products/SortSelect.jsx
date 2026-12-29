import { Select } from "../../components/ui";

const TRI_OPTIONS = [
  { value: "", label: "Pertinence" },
  { value: "prix_asc", label: "Prix croissant" },
  { value: "prix_desc", label: "Prix décroissant" },
  { value: "note_desc", label: "Meilleures notes" },
  { value: "nouveautes", label: "Nouveautés" },
];

export default function SortSelect({ value = "", onChange }) {
  return (
    <Select
      aria-label="Trier les produits"
      options={TRI_OPTIONS}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ minWidth: "185px" }}
    />
  );
}
