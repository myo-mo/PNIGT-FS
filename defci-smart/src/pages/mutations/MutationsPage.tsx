import { Link } from "react-router-dom"
import DashboardLayout from "../../components/layout/DashboardLayout"
import { MUTATIONS } from "../../data/mock"
import { Eye, Plus, CheckCircle, XCircle } from "lucide-react"

export default function MutationsPage() {
  // Statistiques
  const total = MUTATIONS.length
  const enCours = MUTATIONS.filter(m => m.statut !== "VALIDE_MINISTRE" && m.statut !== "REJETE").length
  const validees = MUTATIONS.filter(m => m.statut === "VALIDE_MINISTRE").length
  const rejetees = MUTATIONS.filter(m => m.statut === "REJETE").length

  // Exemple de workflow pour une mutation en cours
  const workflowExample = MUTATIONS.find(m => m.statut !== "VALIDE_MINISTRE" && m.statut !== "REJETE")

  const workflowSteps = [
    { id: "SOUMIS", label: "1. RH", sub: "J+0" },
    { id: "VALIDE_CHEF", label: "2. Chef Unité", sub: "J+1" },
    { id: "VALIDE_DRH", label: "3. Direction", sub: "J+3" },
    { id: "VALIDE_DIRECTION", label: "4. Ministre", sub: "J+5" },
  ]

  const getStepStatus = (statut: string, stepId: string) => {
    const steps = ["SOUMIS", "VALIDE_CHEF", "VALIDE_DRH", "VALIDE_DIRECTION"]
    const currentIndex = steps.indexOf(statut)
    const stepIndex = steps.indexOf(stepId)
    
    if (statut === "REJETE") {
      return stepIndex <= currentIndex ? "rejected" : "pending"
    }
    if (stepIndex < currentIndex) return "done"
    if (stepIndex === currentIndex) return "current"
    return "pending"
  }

  const getStatutBadge = (statut: string) => {
    switch(statut) {
      case "SOUMIS": return <span className="badge badge-blue">Soumis</span>
      case "VALIDE_CHEF": return <span className="badge badge-pending">Chef Unité</span>
      case "VALIDE_DRH": return <span className="badge badge-pending">DRH</span>
      case "VALIDE_DIRECTION": return <span className="badge badge-pending">Direction</span>
      case "VALIDE_MINISTRE": return <span className="badge badge-active">✓ Validé</span>
      case "REJETE": return <span className="badge badge-danger">✗ Rejeté</span>
      default: return <span className="badge badge-gray">{statut}</span>
    }
  }

  return (
    <DashboardLayout>
      {/* En-tête */}
      <div className="pg-hdr">
        <div>
          <h1>Gestion des Mutations</h1>
          <p>{total} demandes · Délai moyen : 4.2 jours · Objectif : 5 jours</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
            <div style={{ padding: "10px 14px", borderRadius: 12, background: "#F4F6F9" }}>
              En cours : <strong>{enCours}</strong>
            </div>
            <div style={{ padding: "10px 14px", borderRadius: 12, background: "#F4F6F9" }}>
              Validées : <strong>{validees}</strong>
            </div>
            <div style={{ padding: "10px 14px", borderRadius: 12, background: "#F4F6F9" }}>
              Rejetées : <strong>{rejetees}</strong>
            </div>
          </div>
        </div>
        <button className="btn btn-primary btn-sm">
          <Plus size={14} /> Nouvelle Mutation
        </button>
      </div>

      {/* Workflow exemple */}
      {workflowExample && (
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="ch">
            <h3>Workflow — {workflowExample.agentNom}</h3>
            {getStatutBadge(workflowExample.statut)}
          </div>
          <div className="cb">
            <div className="workflow">
              {workflowSteps.map((step, index) => {
                const status = getStepStatus(workflowExample.statut, step.id)
                return (
                  <div key={step.id} className={`workflow-step ${status === 'done' || status === 'current' ? 'done' : ''} ${status === 'current' ? 'current' : ''}`}>
                    <div className={`workflow-dot ${status === 'done' ? 'done' : ''} ${status === 'current' ? 'current' : ''} ${status === 'rejected' ? 'rejected' : ''}`}>
                      {status === 'done' && <CheckCircle size={12} />}
                      {status === 'current' && <span>{index + 1}</span>}
                      {status === 'pending' && <span>{index + 1}</span>}
                      {status === 'rejected' && <XCircle size={12} />}
                    </div>
                    <div className="workflow-label">
                      {step.label}
                      <br />
                      <small style={{ fontWeight: 400, color: "var(--text-3)" }}>{step.sub}</small>
                    </div>
                  </div>
                )
              })}
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 10 }}>
              <button className="btn btn-danger btn-sm">
                <XCircle size={14} /> Rejeter
              </button>
              <button className="btn btn-success btn-sm">
                <CheckCircle size={14} /> Valider Étape
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Liste des mutations */}
      <div className="card">
        <div className="ch">
          <h3>Toutes les demandes en cours</h3>
        </div>
        <table>
          <thead>
            <tr>
              <th>Réf.</th>
              <th>Agent</th>
              <th>De</th>
              <th>Vers</th>
              <th>Motif</th>
              <th>Étape</th>
              <th>Délai</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {MUTATIONS.map((mutation) => (
              <tr key={mutation.id}>
                <td className="mono" style={{ fontSize: 11 }}>{mutation.id}</td>
                <td style={{ fontWeight: 700 }}>{mutation.agentNom}</td>
                <td style={{ fontSize: 11 }}>{mutation.uniteDepart}</td>
                <td style={{ fontSize: 11, color: "var(--primary)", fontWeight: 700 }}>
                  {mutation.uniteArrivee}
                </td>
                <td style={{ fontSize: 11 }}>{mutation.motif}</td>
                <td>{getStatutBadge(mutation.statut)}</td>
                <td>
                  <span className="mono" style={{ color: mutation.statut === "REJETE" ? "var(--danger)" : "var(--success)" }}>
                    {mutation.statut === "REJETE" ? "Rejeté" : mutation.statut === "VALIDE_MINISTRE" ? "Terminé" : "J+2"}
                  </span>
                </td>
                <td>
                  <Link to={`/mutations/${mutation.id}`} className="btn btn-primary btn-xs">
                    <Eye size={12} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  )
}