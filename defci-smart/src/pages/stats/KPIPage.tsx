import DashboardLayout from "../../components/layout/DashboardLayout"
import { AGENTS } from "../../data/mock"
import { 
  TrendingUp,
  Users, 
  Clock,
} from "lucide-react"

export default function KPIPage() {
  const totalAgents = AGENTS.length
  const agentsActifs = AGENTS.filter(a => a.statut === "ACTIF").length
  const tauxNum = 100 // 100% des effectifs numérisés
  const agentsFictifs = 2840 // Donnée mockée
  const economies = 14 // 14 milliards FCFA
  const pensionsLiquidees = 98.4 // %

  // Données pour le graphique (temps de traitement mutations)
  const mois = ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Act."]
  const valeurs = [90, 78, 62, 48, 33, 25, 18]

  return (
    <DashboardLayout>
      {/* En-tête */}
      <div className="pg-hdr">
        <div>
          <h1>Tableau de Bord Ministériel</h1>
          <p>Vue stratégique consolidée · Ministère Défense & Intérieur</p>
        </div>
      </div>

      {/* KPI Hero */}
      <div className="kpi-hero">
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ 
            fontSize: 44, 
            fontWeight: 900, 
            fontFamily: "var(--mono)", 
            lineHeight: 1 
          }}>
            {totalAgents}
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,.5)", marginTop: 3 }}>
            agents sous gestion numérique
          </div>
        </div>
        <div style={{ flex: 1, position: "relative", zIndex: 1 }}>
          <h2 style={{ color: "#fff", fontSize: 15, fontWeight: 800, margin: 0 }}>
            Taux de numérisation : {tauxNum}% des effectifs
          </h2>
          <p style={{ color: "rgba(255,255,255,.55)", fontSize: 11, marginTop: 4 }}>
            Zéro agent fictif · Mutations en 4.2 jours · Pensions en &lt;30 jours
          </p>          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "#D8F3DC", fontSize: 11 }}>
              <TrendingUp size={14} /> Agents actifs : <strong>{agentsActifs}</strong>
            </span>
          </div>        </div>
      </div>

      {/* Grille 2 colonnes */}
      <div className="grid-2">
        {/* Graphique : Temps de traitement */}
        <div className="card">
          <div className="ch">
            <h3>Temps de traitement mutations</h3>
          </div>
          <div className="cb">
            <div className="chart">
              {valeurs.map((v, i) => {
                const colors = [ "#E63946", "#E63946", "#F4A261", "#F4A261", "#52B788", "#52B788", "#1B4332" ]
                return (
                  <div 
                    key={i} 
                    className="bar" 
                    style={{ 
                      height: `${v}%`, 
                      background: colors[i] || "#1B4332",
                      minHeight: 4,
                    }} 
                  />
                )
              })}
            </div>
            <div className="cls">
              {mois.map((m, i) => (
                <span key={i}>{m}</span>
              ))}
            </div>
            <div style={{ 
              textAlign: "center", 
              fontSize: 11, 
              color: "var(--text-2)", 
              marginTop: 7 
            }}>
              De <strong style={{ color: "var(--danger)" }}>60 jours</strong> à <strong style={{ color: "var(--success)" }}>4.2 jours</strong> — réduction de <strong style={{ color: "var(--primary)" }}>93%</strong>
            </div>
          </div>
        </div>

        {/* Économies réalisées */}
        <div className="card">
          <div className="ch">
            <h3>Économies réalisées</h3>
          </div>
          <div className="cb">
            <div style={{
              background: "var(--primary-pale)",
              borderRadius: 8,
              padding: 13,
              marginBottom: 10,
            }}>
              <div style={{ 
                fontSize: 11, 
                color: "var(--primary)", 
                fontWeight: 700, 
                marginBottom: 3 
              }}>
                <Users size={14} style={{ display: "inline", marginRight: 4 }} />
                Agents fictifs éliminés
              </div>
              <div style={{ 
                fontSize: 20, 
                fontWeight: 900, 
                fontFamily: "var(--mono)", 
                color: "var(--primary)" 
              }}>
                {agentsFictifs.toLocaleString()}
              </div>
              <div style={{ fontSize: 11, color: "var(--primary-light)" }}>
                ≈ {economies} milliards FCFA économisés/an
              </div>
            </div>

            <div style={{
              background: "#EFF6FF",
              borderRadius: 8,
              padding: 13,
            }}>
              <div style={{ 
                fontSize: 11, 
                color: "#1D4ED8", 
                fontWeight: 700, 
                marginBottom: 3 
              }}>
                <Clock size={14} style={{ display: "inline", marginRight: 4 }} />
                Pensions liquidées &lt; 30j
              </div>
              <div style={{ 
                fontSize: 20, 
                fontWeight: 900, 
                fontFamily: "var(--mono)", 
                color: "#1D4ED8" 
              }}>
                {pensionsLiquidees}%
              </div>
              <div style={{ fontSize: 11, color: "#3B82F6" }}>
                vs 12–24 mois avant DEFCI-SMART
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}