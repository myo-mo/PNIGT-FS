import AgentLayout from "../../components/layout/AgentLayout"
import { useAuthStore } from "../../store/authStore"
import { AGENTS } from "../../data/mock"
import { FileText } from "lucide-react"

export default function PortailPage() {
  const user = useAuthStore((s) => s.user)
  
  // Trouver l'agent connecté
  let agent = AGENTS.find(a => a.id === user?.agentId)
  
  // Si pas d'agent connecté, prendre le premier agent pour la démo
  if (!agent && AGENTS.length > 0) {
    agent = AGENTS[0]
  }

  if (!agent) {
    return (
      <AgentLayout>
        <div style={{ textAlign: "center", padding: 60 }}>
          <h2 style={{ color: "#6C757D" }}>Aucun agent trouvé</h2>
        </div>
      </AgentLayout>
    )
  }

  const corpsLabels: Record<string, string> = {
    FAC: "FACI",
    GEN: "Gendarmerie Nationale",
    POL: "Police Nationale",
    EAF: "Eaux et Forêts",
    PRC: "Protection Civile",
  }

  const initials = `${agent.nom[0]}${agent.prenoms[0]}`.toUpperCase()
  const anciennete = new Date().getFullYear() - new Date(agent.dateRecrutement).getFullYear()

  // Demandes en cours (mockées)
  const demandes = [
    { type: "Congé annuel 21 jours", date: "01/06/2026", statut: "APPROUVEE", etape: "Validée Chef" },
    { type: "Demande de mutation — Yamoussoukro", date: "28/05/2026", statut: "EN_ATTENTE", etape: "DRH → Direction" },
  ]

  // Parcours carrière (mocké)
  const carriere = [
    { date: "2008", title: "Gardien de la Paix → Brigadier" },
    { date: "2016", title: "Brigadier Chef" },
    { date: "2022 — Présent", title: "Adjudant", current: true },
  ]

  return (
    <AgentLayout>
      {/* KPI Hero */}
      <div className="kpi-hero">
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ 
            fontSize: 36, 
            fontWeight: 900, 
            fontFamily: "var(--mono)", 
            lineHeight: 1 
          }}>
            {initials}
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,.5)", marginTop: 4 }}>
            Portail Personnel
          </div>
        </div>
        <div style={{ flex: 1, position: "relative", zIndex: 1 }}>
          <h2 style={{ color: "#fff", fontSize: 19, fontWeight: 900, margin: 0 }}>
            {agent.nom} {agent.prenoms} — {agent.grade}
          </h2>
          <p style={{ color: "rgba(255,255,255,.7)", fontSize: 12, marginTop: 4 }}>
            {agent.matricule} · {agent.unite} · {corpsLabels[agent.corps] || agent.corps} · {anciennete} ans de service
          </p>
          <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
            <span style={{ 
              background: "rgba(255,255,255,.12)", 
              color: "#fff", 
              padding: "3px 10px", 
              borderRadius: 20, 
              fontSize: 10, 
              fontWeight: 700 
            }}>
              📶 Mode hors-ligne disponible
            </span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 7, position: "relative", zIndex: 1 }}>
          <button className="hbtn acc" style={{ background: "var(--accent)", borderColor: "var(--accent)" }}>
            <FileText size={14} /> Nouvelle demande
          </button>
        </div>
      </div>

      {/* Informations rapides */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 12,
        marginBottom: 20,
      }}>
        <div className="card" style={{ padding: "14px 16px" }}>
          <div style={{ fontSize: 11, color: "#6C757D", fontWeight: 600 }}>Matricule</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#1B4332", fontFamily: "monospace", marginTop: 2 }}>
            {agent.matricule}
          </div>
        </div>
        <div className="card" style={{ padding: "14px 16px" }}>
          <div style={{ fontSize: 11, color: "#6C757D", fontWeight: 600 }}>Grade</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#1B4332", marginTop: 2 }}>
            {agent.grade}
          </div>
        </div>
        <div className="card" style={{ padding: "14px 16px" }}>
          <div style={{ fontSize: 11, color: "#6C757D", fontWeight: 600 }}>Unité</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#1B4332", marginTop: 2 }}>
            {agent.unite}
          </div>
        </div>
        <div className="card" style={{ padding: "14px 16px" }}>
          <div style={{ fontSize: 11, color: "#6C757D", fontWeight: 600 }}>Ancienneté</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#1B4332", marginTop: 2 }}>
            {anciennete} ans
          </div>
        </div>
      </div>

      {/* Grille 2 colonnes */}
      <div className="grid-2">
        {/* Mes demandes */}
        <div className="card">
          <div className="ch">
            <h3>Mes demandes en cours</h3>
          </div>
          <div className="cb" style={{ padding: 0 }}>
            <table>
              <thead>
                <tr>
                  <th>Demande</th>
                  <th>Soumise</th>
                  <th>Statut</th>
                  <th>Étape</th>
                </tr>
              </thead>
              <tbody>
                {demandes.map((demande, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 700 }}>{demande.type}</td>
                    <td className="mono">{demande.date}</td>
                    <td>
                      <span className={`badge ${demande.statut === "APPROUVEE" ? "badge-active" : "badge-pending"}`}>
                        {demande.statut === "APPROUVEE" ? "✓ Approuvée" : "En attente"}
                      </span>
                    </td>
                    <td style={{ fontSize: 11 }}>{demande.etape}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Parcours */}
        <div className="card">
          <div className="ch">
            <h3>Mon parcours de carrière</h3>
          </div>
          <div className="cb">
            <div className="timeline">
              {carriere.map((item, i) => (
                <div key={i} className="timeline-item">
                  <div className={`timeline-dot ${item.current ? 'green' : 'gray'}`} />
                  <div className="timeline-date">{item.date}</div>
                  <div className="timeline-title">{item.title}</div>
                  {item.current && (
                    <div className="timeline-current">✦ Grade actuel · Promouvable</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AgentLayout>
  )
}