import { useDispatch } from "react-redux";
import { changerStatutCommande } from "../orders/ordersSlice";
import { afficherToast } from "../ui/uiSlice";
import OrderStatusBadge, { STATUTS_COMMANDES } from "../orders/OrderStatusBadge";
import { Price, Select } from "../../components/ui";
import { formatDate } from "../../utils/formatPrix";
import styles from "./Admin.module.css";

export default function OrdersTable({ commandes = [] }) {
  const dispatch = useDispatch();

  async function handleStatutChange(commande, nouveauStatut) {
    if (nouveauStatut === commande.statut) return;
    const action = await dispatch(
      changerStatutCommande({
        id: commande.id,
        statut: nouveauStatut,
        ancienStatut: commande.statut,
        items: commande.items,
      })
    );
    if (changerStatutCommande.fulfilled.match(action)) {
      dispatch(
        afficherToast({
          type: "succes",
          message:
            nouveauStatut === "annulee"
              ? `Commande #${commande.id} annulée (stock restauré).`
              : `Statut de la commande #${commande.id} mis à jour.`,
        })
      );
    }
  }

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>N°</th>
            <th>Date</th>
            <th>Client</th>
            <th>Articles</th>
            <th>Total</th>
            <th>Statut</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {commandes.map((cmd) => (
            <tr key={cmd.id}>
              <td>
                <strong>#{cmd.id}</strong>
              </td>
              <td>{formatDate(cmd.creeLe)}</td>
              <td>
                <div>{cmd.adresse?.nom ?? `Utilisateur #${cmd.userId}`}</div>
                <div style={{ fontSize: "var(--font-size-xs)", color: "var(--color-text-secondary)" }}>
                  {cmd.adresse?.ville}
                </div>
              </td>
              <td>
                {cmd.items?.reduce((n, i) => n + i.quantite, 0) ?? 0} article(s)
              </td>
              <td>
                <Price centimes={cmd.total} size="sm" />
              </td>
              <td>
                <OrderStatusBadge statut={cmd.statut} />
              </td>
              <td style={{ minWidth: "160px" }}>
                <Select
                  aria-label={`Statut de la commande #${cmd.id}`}
                  value={cmd.statut}
                  options={STATUTS_COMMANDES}
                  onChange={(e) => handleStatutChange(cmd, e.target.value)}
                />
              </td>
            </tr>
          ))}
          {commandes.length === 0 && (
            <tr>
              <td colSpan={7} style={{ textAlign: "center", padding: "var(--space-6)", color: "var(--color-text-secondary)" }}>
                Aucune commande à afficher.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
