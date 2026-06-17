import { AGENTS, MUTATIONS, SIGNALEMENTS } from "../../data/mock"
import DashboardLayout from "../../components/layout/DashboardLayout"
export default function DashboardPage() {

  const totalAgents = AGENTS.length

  const agentsActifs = AGENTS.filter(
    (a) => a.statut === "ACTIF"
  ).length

  const totalMutations = MUTATIONS.length

  const totalSignalements = SIGNALEMENTS.length

 return (
  <DashboardLayout>
    <h1
      style={{
        marginBottom: 30,
      }}
    >
      Dashboard DRH
    </h1>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 20,
      }}
    >
      <Card title="Agents" value={totalAgents} />
      <Card title="Agents Actifs" value={agentsActifs} />
      <Card title="Mutations" value={totalMutations} />
      <Card title="Signalements" value={totalSignalements} />
    </div>
  </DashboardLayout>
)
}

function Card({
  title,
  value,
}: {
  title: string
  value: number
}) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: 16,
        padding: 25,
        boxShadow: "0 3px 12px rgba(0,0,0,0.08)",
      }}
    >
      <div
        style={{
          color: "#666",
          marginBottom: 10,
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontSize: 32,
          fontWeight: 700,
        }}
      >
        {value}
      </div>
    </div>
  )
}