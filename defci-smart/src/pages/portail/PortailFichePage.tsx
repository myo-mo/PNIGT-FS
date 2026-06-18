import AgentLayout from "../../components/layout/AgentLayout"
import { useAuthStore } from "../../store/authStore"
import { AGENTS } from "../../data/mock"
import { Printer } from "lucide-react"


export default function PortailFichePage() {
  const user = useAuthStore((s) => s.user)
  
  let agent = AGENTS.find(a => a.id === user?.agentId)
  if (!agent && AGENTS.length > 0) agent = AGENTS[0]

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

  const getStatutBadge = (statut: string) => {
    switch(statut) {
      case "ACTIF": return <span className="badge badge-active">● Actif</span>
      case "CONGE": return <span className="badge badge-blue">Congé</span>
      case "SUSPENDU": return <span className="badge badge-danger">Suspendu</span>
      case "RETRAITE": return <span className="badge badge-gray">Retraité</span>
      default: return <span className="badge badge-gray">{statut}</span>
    }
  }

  const initials = `${agent.nom[0]}${agent.prenoms[0]}`.toUpperCase()

  return (
    <AgentLayout>
      <div className="pg-hdr">
        <div>
          <h1>Ma Fiche</h1>
          <p>Consultez l'ensemble de vos informations personnelles et professionnelles</p>
        </div>
      </div>

      {/* Hero */}
      <div className="hero-agent" style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 18 }}>
  <div style={{
    width: 80,
    height: 80,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #F4A261, #E76F51)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 32,
    fontWeight: 900,
    color: "#fff",
    flexShrink: 0,
    border: "3px solid rgba(255,255,255,.15)",
  }}>
    {initials}
  </div>
  <div className="hero-info">
    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
      <h2>{agent.nom} {agent.prenoms}</h2>
      {getStatutBadge(agent.statut)}
      <span style={{ 
        background: "rgba(255,255,255,.15)", 
        color: "#fff", 
        padding: "3px 10px", 
        borderRadius: 6, 
        fontSize: 11, 
        fontWeight: 800 
      }}>
        {agent.grade}
      </span>
    </div>
    <div className="hero-meta">
      <div className="hero-meta-item">🪪 <strong>{agent.matricule}</strong></div>
      <div className="hero-meta-item">🏢 <strong>{agent.unite}</strong></div>
      <div className="hero-meta-item">📅 <strong>{new Date().getFullYear() - new Date(agent.dateRecrutement).getFullYear()} ans de service</strong></div>
    </div>
  </div>
  {/* 👇 AJOUTE CE BLOC ICI 👇 */}
  <div style={{ display: "flex", gap: 7, position: "relative", zIndex: 1, flexShrink: 0 }}>
<button 
  className="hbtn" 
  style={{ 
    background: "var(--accent)", 
    borderColor: "var(--accent)",
    color: "#fff",
    padding: "8px 16px",
    borderRadius: "8px",
    border: "none",
    fontSize: "12px",
    fontWeight: 700,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    transition: "0.15s",
    fontFamily: "var(--font)",
  }}
  onClick={() => window.print()}
>
  <Printer size={14} /> PDF
</button>
  </div>
</div>

      {/* Grille d'informations */}
      <div className="grid-2">
        <div className="card">
          <div className="ch"><h3>Informations personnelles</h3></div>
          <div className="cb">
            <div className="info-grid">
              <div className="info-item">
                <div className="info-label">Nom</div>
                <div className="info-value">{agent.nom}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Prénom(s)</div>
                <div className="info-value">{agent.prenoms}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Matricule</div>
                <div className="info-value mono">{agent.matricule}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Date naissance</div>
                <div className="info-value">{new Date(agent.dateNaissance).toLocaleDateString('fr-FR')}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Nationalité</div>
                <div className="info-value">Ivoirienne</div>
              </div>
              <div className="info-item">
                <div className="info-label">Situation familiale</div>
                <div className="info-value">Marié · 3 enfants</div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="ch"><h3>Données professionnelles</h3></div>
          <div className="cb">
            <div className="info-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div className="info-item">
                <div className="info-label">Corps</div>
                <div className="info-value">{corpsLabels[agent.corps] || agent.corps}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Grade</div>
                <div className="info-value">{agent.grade}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Unité</div>
                <div className="info-value">{agent.unite}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Date recrutement</div>
                <div className="info-value">{new Date(agent.dateRecrutement).toLocaleDateString('fr-FR')}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Ancienneté</div>
                <div className="info-value mono">{new Date().getFullYear() - new Date(agent.dateRecrutement).getFullYear()} ans</div>
              </div>
              <div className="info-item">
                <div className="info-label">Statut</div>
                <div className="info-value">{getStatutBadge(agent.statut)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Formations */}
      <div className="card" style={{ marginTop: 16 }}>
        <div className="ch"><h3>Mes formations</h3></div>
        <div className="cb">
          {agent.formationsSuivies && agent.formationsSuivies.length > 0 ? (
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {agent.formationsSuivies.map((formation, i) => (
                <li key={i} style={{
                  padding: "10px 14px",
                  borderBottom: i < (agent.formationsSuivies?.length ?? 0) - 1 ? "1px solid var(--border)" : "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}>
                  <span style={{ fontSize: 18 }}>📜</span>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{formation}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: "#6C757D", textAlign: "center", padding: 20 }}>
              Aucune formation enregistrée
            </p>
          )}
        </div>
      </div>
    </AgentLayout>
  )
}