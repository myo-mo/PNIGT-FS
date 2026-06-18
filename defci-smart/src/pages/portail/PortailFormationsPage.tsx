import AgentLayout from "../../components/layout/AgentLayout"
import { useAuthStore } from "../../store/authStore"
import { AGENTS } from "../../data/mock"
import { CheckCircle } from "lucide-react"

export default function PortailFormationsPage() {
  const user = useAuthStore((s) => s.user)
  
  let agent = AGENTS.find(a => a.id === user?.agentId)
  if (!agent && AGENTS.length > 0) agent = AGENTS[0]

  const formations = agent?.formationsSuivies || [
    "Formation en cybersécurité - Abidjan, 2023",
    "Stage de commandement - École Nationale, 2022",
    "Formation droits de l'homme - ONUCI, 2021",
  ]

  return (
    <AgentLayout>
      <div className="pg-hdr">
        <div>
          <h1>Mes formations</h1>
          <p>Liste des formations suivies et certifications obtenues</p>
        </div>
      </div>

      <div className="card">
        <div className="ch">
          <h3>Formations & certifications</h3>
          <span className="badge badge-active">{formations.length} formations</span>
        </div>
        <div className="cb" style={{ padding: 0 }}>
          {formations.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>Formation</th>
                  <th>Année</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {formations.map((formation, i) => {
                  // Extraire l'année de la formation (si présente)
                  const yearMatch = formation.match(/\d{4}/)
                  const year = yearMatch ? yearMatch[0] : "N/A"
                  return (
                    <tr key={i}>
                      <td style={{ fontWeight: 600 }}>{formation}</td>
                      <td className="mono">{year}</td>
                      <td>
                        <span className="badge badge-active">
                          <CheckCircle size={12} /> Certifié
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          ) : (
            <p style={{ color: "#6C757D", textAlign: "center", padding: 30 }}>
              Aucune formation enregistrée
            </p>
          )}
        </div>
      </div>
    </AgentLayout>
  )
}