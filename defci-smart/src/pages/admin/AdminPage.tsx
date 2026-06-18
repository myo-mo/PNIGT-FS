import DashboardLayout from "../../components/layout/DashboardLayout"
import { 
  UserCog,
  Database,
  ShieldCheck,
  UserPlus,
  ChevronRight
} from "lucide-react"

export default function AdminPage() {
  const cards = [
    {
      icon: UserCog,
      color: "#1B4332",
      bg: "rgba(27,67,50,0.1)",
      title: "Utilisateurs",
      desc: "Comptes · Rôles · Permissions",
      action: "Gérer les utilisateurs",
    },
    {
      icon: Database,
      color: "#3B82F6",
      bg: "rgba(59,130,246,0.1)",
      title: "Sauvegardes",
      desc: "Backup J/H/M · Restauration",
      action: "Configurer les sauvegardes",
    },
    {
      icon: ShieldCheck,
      color: "#8B5CF6",
      bg: "rgba(139,92,246,0.1)",
      title: "Sécurité",
      desc: "MFA · Sessions · WAF · IDS",
      action: "Voir les paramètres de sécurité",
    },
  ]

  return (
    <DashboardLayout>
      {/* En-tête */}
      <div className="pg-hdr">
        <div>
          <h1>Administration Système</h1>
          <p>Gestion des utilisateurs, rôles, permissions et configuration</p>
        </div>
      </div>

      {/* 3 cartes */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(3, 1fr)", 
        gap: 12,
        marginBottom: 18,
      }}>
        {cards.map((card, i) => {
          const Icon = card.icon
          return (
            <div 
              key={i}
              className="card"
              style={{ 
                cursor: "pointer",
                transition: "0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#F4A261"
                e.currentTarget.style.boxShadow = "0 4px 16px rgba(244,162,97,0.15)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)"
                e.currentTarget.style.boxShadow = "var(--shadow)"
              }}
            >
              <div className="cb" style={{ textAlign: "center", padding: 22 }}>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: 10,
                  background: card.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                  color: card.color,
                  margin: "0 auto 12px",
                }}>
                  <Icon size={22} />
                </div>
                <div style={{ fontWeight: 800, marginBottom: 4 }}>
                  {card.title}
                </div>
                <div style={{ fontSize: 11, color: "var(--text-2)", marginBottom: 12 }}>
                  {card.desc}
                </div>
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  fontSize: 11,
                  fontWeight: 600,
                  color: "var(--primary)",
                }}>
                  {card.action}
                  <ChevronRight size={14} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Section utilisateurs (simplifiée) */}
      <div className="card">
        <div className="ch">
          <h3>Utilisateurs récents</h3>
          <button className="btn btn-primary btn-sm">
            <UserPlus size={14} /> Ajouter
          </button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Matricule</th>
              <th>Nom</th>
              <th>Rôle</th>
              <th>Statut</th>
              <th>Dernière connexion</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="mono">DRH-0001</td>
              <td style={{ fontWeight: 700 }}>YAPI Kouame Bernard</td>
              <td><span className="badge badge-active">DRH</span></td>
              <td><span className="badge badge-active">Actif</span></td>
              <td className="mono">10/06/2026 14:28</td>
              <td>
                <button className="btn btn-outline btn-xs">Modifier</button>
              </td>
            </tr>
            <tr>
              <td className="mono">DIR-0001</td>
              <td style={{ fontWeight: 700 }}>ASSI Françoise</td>
              <td><span className="badge badge-blue">Directeur</span></td>
              <td><span className="badge badge-active">Actif</span></td>
              <td className="mono">09/06/2026 09:15</td>
              <td>
                <button className="btn btn-outline btn-xs">Modifier</button>
              </td>
            </tr>
            <tr>
              <td className="mono">GEN-2024-0247</td>
              <td style={{ fontWeight: 700 }}>KOUASSI Jean-Baptiste</td>
              <td><span className="badge badge-gray">Agent</span></td>
              <td><span className="badge badge-active">Actif</span></td>
              <td className="mono">08/06/2026 16:42</td>
              <td>
                <button className="btn btn-outline btn-xs">Modifier</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  )
}