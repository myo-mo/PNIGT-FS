import DashboardLayout from "../../components/layout/DashboardLayout"
import { AGENTS } from "../../data/mock"

export default function RetraitesPage() {
  // Pour la démo, on utilise les agents existants avec des dates mockées
  const agentsRetraite = AGENTS.map((agent, index) => ({
    ...agent,
    dateRetraite: new Date(2026 + index, 8 + index, 15 + index).toLocaleDateString('fr-FR'),
    anciennete: new Date().getFullYear() - new Date(agent.dateRecrutement).getFullYear(),
    dossier: index % 2 === 0 ? "Complet" : "En cours",
    pension: (750000 + index * 50000).toLocaleString(),
  }))

  const urgence = agentsRetraite.filter((_, i) => i < 2).length // < 6 mois
  const moyen = agentsRetraite.filter((_, i) => i >= 2 && i < 4).length // 6-12 mois
  const long = agentsRetraite.filter((_, i) => i >= 4).length // 12-24 mois
  const complets = agentsRetraite.filter(a => a.dossier === "Complet").length

  return (
    <DashboardLayout>
      {/* En-tête */}
      <div className="pg-hdr">
        <div>
          <h1>Gestion des Retraites</h1>
          <p>{agentsRetraite.length} agents à moins de 24 mois · Objectif liquidation &lt; 30 jours</p>
        </div>
      </div>

      {/* 4 StatCards */}
      <div className="sg" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
        <div className="sc red">
          <div className="sl">&lt; 6 mois</div>
          <div className="sv">{urgence}</div>
          <div className="ss">Urgence</div>
        </div>
        <div className="sc">
          <div className="sl">6–12 mois</div>
          <div className="sv">{moyen}</div>
        </div>
        <div className="sc blue">
          <div className="sl">12–24 mois</div>
          <div className="sv">{long}</div>
        </div>
        <div className="sc green">
          <div className="sl">Dossiers complets</div>
          <div className="sv">{complets}%</div>
        </div>
      </div>

      {/* Tableau */}
      <div className="card">
        <div className="ch">
          <h3>Agents en cours de dossier retraite</h3>
        </div>
        <table>
          <thead>
            <tr>
              <th>Agent</th>
              <th>Corps</th>
              <th>Date retraite</th>
              <th>Ancienneté</th>
              <th>Dossier</th>
              <th>Pension estimée</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {agentsRetraite.map((agent) => (
              <tr key={agent.id}>
                <td style={{ fontWeight: 700 }}>
                  {agent.nom} {agent.prenoms}
                </td>
                <td>
                  <span className={`
                    ${agent.corps === "POL" ? "cb-police" : 
                      agent.corps === "GEN" ? "cb-gend" : 
                      agent.corps === "FAC" ? "cb-faci" : 
                      agent.corps === "EAF" ? "cb-eaux" : "cb-pc"}
                  `}>
                    {agent.corps === "POL" ? "Police" : 
                     agent.corps === "GEN" ? "Gendarmerie" : 
                     agent.corps === "FAC" ? "FACI" : 
                     agent.corps === "EAF" ? "Eaux" : "Prot.Civ."}
                  </span>
                </td>
                <td className="mono">{agent.dateRetraite}</td>
                <td className="mono">{agent.anciennete} ans</td>
                <td>
                  <span className={`badge ${agent.dossier === "Complet" ? "badge-active" : "badge-pending"}`}>
                    {agent.dossier}
                  </span>
                </td>
                <td className="mono">{agent.pension} FCFA/mois</td>
                <td>
                  <button className={`btn ${agent.dossier === "Complet" ? "btn-success" : "btn-accent"} btn-xs`}>
                    {agent.dossier === "Complet" ? "Liquider" : "Compléter"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  )
}