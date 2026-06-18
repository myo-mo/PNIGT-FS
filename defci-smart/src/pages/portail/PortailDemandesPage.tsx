import AgentLayout from "../../components/layout/AgentLayout"
import { FileText, CheckCircle, Clock, XCircle } from "lucide-react"

export default function PortailDemandesPage() {
  // const user = useAuthStore((s) => s.user)

  // Demandes mockées spécifiques à l'agent
  const demandes = [
    { 
      id: "DEM-001", 
      type: "Congé annuel", 
      date: "01/06/2026", 
      statut: "APPROUVEE", 
      etape: "Validée", 
      description: "21 jours de congé annuel" 
    },
    { 
      id: "DEM-002", 
      type: "Mutation", 
      date: "28/05/2026", 
      statut: "EN_ATTENTE", 
      etape: "DRH → Direction", 
      description: "Demande de mutation vers Yamoussoukro" 
    },
    { 
      id: "DEM-003", 
      type: "Congé maladie", 
      date: "15/06/2026", 
      statut: "SOUMIS", 
      etape: "En attente validation", 
      description: "Arrêt de travail de 3 jours" 
    },
  ]

  const getStatutBadge = (statut: string) => {
    switch(statut) {
      case "APPROUVEE": return <span className="badge badge-active"><CheckCircle size={12} /> Approuvée</span>
      case "EN_ATTENTE": return <span className="badge badge-pending"><Clock size={12} /> En attente</span>
      case "SOUMIS": return <span className="badge badge-blue">📩 Soumis</span>
      case "REJETEE": return <span className="badge badge-danger"><XCircle size={12} /> Rejetée</span>
      default: return <span className="badge badge-gray">{statut}</span>
    }
  }

  return (
    <AgentLayout>
      <div className="pg-hdr">
        <div>
          <h1>Mes demandes</h1>
          <p>Consultez l'historique de vos demandes</p>
        </div>
        <button className="btn btn-primary btn-sm">
          <FileText size={14} /> Nouvelle demande
        </button>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Référence</th>
              <th>Type</th>
              <th>Description</th>
              <th>Date</th>
              <th>Étape</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {demandes.map((demande) => (
              <tr key={demande.id}>
                <td className="mono" style={{ fontSize: 11 }}>{demande.id}</td>
                <td style={{ fontWeight: 600 }}>{demande.type}</td>
                <td style={{ fontSize: 12 }}>{demande.description}</td>
                <td className="mono" style={{ fontSize: 11 }}>{demande.date}</td>
                <td style={{ fontSize: 12 }}>{demande.etape}</td>
                <td>{getStatutBadge(demande.statut)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AgentLayout>
  )
}