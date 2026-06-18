import DashboardLayout from "../../components/layout/DashboardLayout"
import { Download } from "lucide-react"

export default function AuditPage() {
  // Données mockées pour les logs
  const logs = [
    {
      timestamp: "2026-06-10 14:28:33",
      user: "Col. DIABATÉ K.",
      operation: "UPDATE",
      entite: "Agent POL-2008-04521 — Grade",
      ip: "196.28.14.52",
      resultat: "Succès",
    },
    {
      timestamp: "2026-06-10 11:02:18",
      user: "DRH Adj. KONÉ S.",
      operation: "CREATE",
      entite: "Mutation MUT-2026-0841",
      ip: "196.28.14.88",
      resultat: "Succès",
    },
    {
      timestamp: "2026-06-10 09:44:05",
      user: "SYSTÈME",
      operation: "CREATE",
      entite: "Signalement SCI-A7K2M9",
      ip: "41.202.219.14",
      resultat: "Succès",
    },
    {
      timestamp: "2026-06-10 07:30:12",
      user: "Inconnu",
      operation: "AUTH",
      entite: "3 échecs MFA — Login bloqué",
      ip: "95.211.42.100",
      resultat: "Bloqué",
    },
  ]

  const getOperationBadge = (op: string) => {
    const map: Record<string, { bg: string, color: string }> = {
      "UPDATE": { bg: "#FFF8E7", color: "#92400E" },
      "CREATE": { bg: "#F0FDF4", color: "#166534" },
      "DELETE": { bg: "#FEF2F2", color: "#B91C1C" },
      "AUTH": { bg: "#F5F3FF", color: "#5B21B6" },
      "READ": { bg: "#EFF6FF", color: "#1D4ED8" },
    }
    const style = map[op] || { bg: "#F3F4F6", color: "#374151" }
    return (
      <span style={{
        padding: "2px 8px",
        borderRadius: 4,
        fontSize: 9,
        fontWeight: 800,
        textTransform: "uppercase",
        background: style.bg,
        color: style.color,
      }}>
        {op}
      </span>
    )
  }

  const getResultatBadge = (resultat: string) => {
    if (resultat === "Succès") {
      return <span className="badge badge-active">Succès</span>
    } else if (resultat === "Bloqué") {
      return <span className="badge badge-danger">Bloqué</span>
    } else if (resultat === "Échec") {
      return <span className="badge badge-danger">Échec</span>
    }
    return <span className="badge badge-gray">{resultat}</span>
  }

  return (
    <DashboardLayout>
      {/* En-tête */}
      <div className="pg-hdr">
        <div>
          <h1>Journal d'Audit &amp; Cybersécurité</h1>
          <p>100% des actions tracées · IP + horodatage + acteur</p>
        </div>
      </div>

      {/* 4 StatCards */}
      <div className="sg" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
        <div className="sc green">
          <div className="sl">Événements 24h</div>
          <div className="sv">1 284</div>
        </div>
        <div className="sc red">
          <div className="sl">Tentatives bloquées</div>
          <div className="sv">3</div>
        </div>
        <div className="sc blue">
          <div className="sl">Sessions actives</div>
          <div className="sv">47</div>
        </div>
        <div className="sc">
          <div className="sl">Uptime</div>
          <div className="sv">99.9%</div>
        </div>
      </div>

      {/* Tableau des logs */}
      <div className="card">
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "10px 14px",
          borderBottom: "1px solid var(--border)",
          flexWrap: "wrap",
        }}>
          <select style={{
            padding: "5px 9px",
            border: "1px solid var(--border)",
            borderRadius: 6,
            fontSize: 11,
            outline: "none",
            fontFamily: "var(--font)",
            background: "var(--surface-2)",
          }}>
            <option>Toutes les opérations</option>
            <option>CREATE</option>
            <option>READ</option>
            <option>UPDATE</option>
            <option>DELETE</option>
            <option>AUTH</option>
          </select>
          <input
            type="date"
            style={{
              padding: "5px 9px",
              border: "1px solid var(--border)",
              borderRadius: 6,
              fontSize: 11,
              outline: "none",
              fontFamily: "var(--font)",
              background: "var(--surface-2)",
            }}
          />
          <button className="btn btn-outline btn-sm">
            <Download size={14} /> Exporter
          </button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Utilisateur</th>
              <th>Opération</th>
              <th>Entité</th>
              <th>Adresse IP</th>
              <th>Résultat</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, i) => (
              <tr key={i}>
                <td className="mono" style={{ fontSize: 10 }}>
                  {log.timestamp}
                </td>
                <td style={{ fontWeight: 700, fontSize: 11 }}>
                  {log.user}
                </td>
                <td>{getOperationBadge(log.operation)}</td>
                <td style={{ fontSize: 11 }}>{log.entite}</td>
                <td className="mono" style={{ fontSize: 10 }}>
                  {log.ip}
                </td>
                <td>{getResultatBadge(log.resultat)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  )
}