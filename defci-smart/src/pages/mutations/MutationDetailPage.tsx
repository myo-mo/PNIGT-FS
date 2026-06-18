import { useParams } from "react-router-dom"
import DashboardLayout from "../../components/layout/DashboardLayout"
import { MUTATIONS } from "../../data/mock"

export default function MutationDetailPage() {
  const { id } = useParams()

  const mutation = MUTATIONS.find(
    (m) => m.id === id
  )

  if (!mutation) {
    return (
      <DashboardLayout>
        <h2>Mutation introuvable</h2>
      </DashboardLayout>
    )
  }
  const workflowSteps = [
  "SOUMIS",
  "VALIDE_CHEF",
  "VALIDE_DRH",
  "VALIDE_DIRECTION",
  "VALIDE_MINISTRE",
]

  return (
    <DashboardLayout>
      <h1 style={{ marginBottom: 24 }}>
        Dossier Mutation
      </h1>

      <div
        style={{
          background: "#fff",
          borderRadius: 16,
          padding: 24,
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        <h2>{mutation.agentNom}</h2>

        <p>
          <strong>Matricule :</strong>
          {" "}
          {mutation.agentMatricule}
        </p>

        <p>
          <strong>Départ :</strong>
          {" "}
          {mutation.uniteDepart}
        </p>

        <p>
          <strong>Arrivée :</strong>
          {" "}
          {mutation.uniteArrivee}
        </p>

        <p>
          <strong>Motif :</strong>
          {" "}
          {mutation.motif}
        </p>

        <p>
          <strong>Statut :</strong>
          {" "}
          {mutation.statut}
        </p>

        <hr
          style={{
            margin: "24px 0",
          }}
        />

       <h3>
  Workflow de Validation
</h3>

<div
  style={{
    marginTop: 20,
    marginBottom: 30,
  }}
>
  {workflowSteps.map((step, index) => {
    const active =
      workflowSteps.indexOf(mutation.statut) >= index

    return (
      <div
        key={step}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 12,
        }}
      >
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: "50%",
            background: active
              ? "#1B4332"
              : "#D9D9D9",
          }}
        />

        <span>{step}</span>
      </div>
    )
  })}
</div>

<h3>
  Historique Workflow
</h3>
        

        {mutation.commentaires.map((c) => (
          <div
            key={c.date + c.auteur}
            style={{
              marginBottom: 20,
              paddingLeft: 20,
              borderLeft: "4px solid #1B4332",
            }}
          >
            <strong>
              {c.etape}
            </strong>

            <div>
              {c.auteur}
            </div>

            <div>
              {c.texte}
            </div>

            <small>
              {c.date}
            </small>
          </div>
        ))}
      </div>
    </DashboardLayout>
  )
}