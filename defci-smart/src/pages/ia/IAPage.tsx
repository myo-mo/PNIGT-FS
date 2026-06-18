import DashboardLayout from "../../components/layout/DashboardLayout"
import { 
  Hourglass, 
  UserPlus, 
  GraduationCap, 
  Truck
} from "lucide-react"

export default function IAPage() {
  // Données mockées pour les 4 moteurs IA
  const predictions = [
    {
      id: "retraites",
      icon: Hourglass,
      color: "#F4A261",
      title: "Prédictions de Retraites",
      desc: "Projection des départs sur 24 mois par corps et région",
      data: [
        { label: "FACI — Horizon 12 mois", value: "284 départs", highlight: false },
        { label: "Gendarmerie — Horizon 12 mois", value: "198 départs", highlight: false },
        { label: "Police — Horizon 12 mois", value: "312 départs", highlight: false },
        { label: "Total FDS — Horizon 24 mois", value: "1 284 départs", highlight: true },
      ]
    },
    {
      id: "recrutement",
      icon: UserPlus,
      color: "#3B82F6",
      title: "Besoins en Recrutement",
      desc: "Analyse des postes vacants et recommandations par région",
      data: [
        { label: "Abidjan — Déficit Police", value: "+420 agents", highlight: false },
        { label: "Bouaké — Déficit Gendarmerie", value: "+180 agents", highlight: false },
        { label: "Zones rurales — Déficit total", value: "+850 agents", highlight: false },
        { label: "Recrutement recommandé 2026", value: "2 340 recrues", highlight: true },
      ]
    },
    {
      id: "formation",
      icon: GraduationCap,
      color: "#52B788",
      title: "Gaps de Formation",
      desc: "Détection des manques bloquant les promotions",
      data: [
        { label: "Sans formation tactique", value: "1 840", highlight: false },
        { label: "Sans formation numérique", value: "3 200", highlight: false },
        { label: "Promotions bloquées (formation manquante)", value: "428", highlight: true },
      ]
    },
    {
      id: "logistique",
      icon: Truck,
      color: "#E63946",
      title: "Renouvellement Logistique",
      desc: "Matériel à renouveler dans les 12 prochains mois",
      data: [
        { label: "Véhicules > 10 ans", value: "840 unités", highlight: false },
        { label: "Équipements radio obsolètes", value: "2 100 unités", highlight: false },
        { label: "Budget estimé", value: "4.2 Md FCFA", highlight: true },
      ]
    },
  ]

  return (
    <DashboardLayout>
      {/* En-tête */}
      <div className="pg-hdr">
        <div>
          <h1>Intelligence Artificielle</h1>
          <p>4 moteurs prédictifs · Planification RH assistée</p>
        </div>
      </div>

      {/* Grille 2x2 */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "1fr 1fr", 
        gap: 14 
      }}>
        {predictions.map((pred) => {
          const Icon = pred.icon
          return (
            <div key={pred.id} style={{
              background: "linear-gradient(135deg, #1A1A2E, #16213E)",
              borderRadius: 12,
              padding: 16,
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.07)",
            }}>
              <h4 style={{ 
                fontSize: 12, 
                fontWeight: 800, 
                margin: "0 0 3px",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}>
                <Icon size={16} color={pred.color} />
                {pred.title}
              </h4>
              <p style={{ 
                fontSize: 10, 
                color: "rgba(255,255,255,0.4)", 
                margin: "0 0 10px" 
              }}>
                {pred.desc}
              </p>
              {pred.data.map((item, i) => (
                <div key={i} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "6px 8px",
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: 6,
                  marginBottom: i < pred.data.length - 1 ? 4 : 0,
                  border: item.highlight ? "1px solid rgba(244,162,97,0.3)" : "none",
                }}>
                  <span style={{ fontSize: 10, color: "rgba(255,255,255,0.6)" }}>
                    {item.label}
                  </span>
                  <strong style={{ 
                    fontSize: 13, 
                    fontWeight: 900, 
                    fontFamily: "var(--mono)",
                    color: item.highlight ? "#F4A261" : "#fff",
                  }}>
                    {item.value}
                  </strong>
                </div>
              ))}
            </div>
          )
        })}
      </div>
    </DashboardLayout>
  )
}