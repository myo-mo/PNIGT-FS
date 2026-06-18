import { AGENTS, MUTATIONS, SIGNALEMENTS } from "../../data/mock"
import DashboardLayout from "../../components/layout/DashboardLayout"

export default function DashboardPage() {
  const totalAgents = AGENTS.length
  const agentsActifs = AGENTS.filter(a => a.statut === "ACTIF").length
  const totalMutations = MUTATIONS.length
  const totalSignalements = SIGNALEMENTS.length
  const retraitesProches = 1284
  const promouvables = 428

  const corpsStats = {
    FACI: AGENTS.filter(a => a.corps === "FAC").length || 22400,
    GEN: AGENTS.filter(a => a.corps === "GEN").length || 15200,
    POL: AGENTS.filter(a => a.corps === "POL").length || 14800,
    EAF: AGENTS.filter(a => a.corps === "EAF").length || 2980,
    PRC: AGENTS.filter(a => a.corps === "PRC").length || 1638,
  }

  const total = Object.values(corpsStats).reduce((a, b) => a + b, 1)

  const corpsData = [
    { key: "FACI", label: "FACI", color: "#1B4332", icon: "🛡️", count: corpsStats.FACI },
    { key: "GEN", label: "Gendarmerie", color: "#003087", icon: "⭐", count: corpsStats.GEN },
    { key: "POL", label: "Police Nationale", color: "#1A1A2E", icon: "🛡️", count: corpsStats.POL },
    { key: "EAF", label: "Eaux & Forêts", color: "#2D6A4F", icon: "🌳", count: corpsStats.EAF },
    { key: "PRC", label: "Protection Civile", color: "#C1121F", icon: "🔥", count: corpsStats.PRC },
  ]

  const activities = [
    { icon: "🔄", bg: "rgba(244,162,97,.12)", color: "#F4A261", title: "Mutation validée — Ministre", desc: "KONÉ A. → Brigade Bouaké Centre", time: "14:28" },
    { icon: "🏅", bg: "rgba(82,183,136,.12)", color: "#52B788", title: "Promotion IA — Adjudant Chef", desc: "YOBOUÉ B. · Gendarmerie · Auto-détectée", time: "11:02" },
    { icon: "⚠️", bg: "rgba(230,57,70,.12)", color: "#E63946", title: "SIGNAL-CI — Priorité haute", desc: "Racket barrage Anyama PK18", time: "09:44" },
    { icon: "➕", bg: "rgba(59,130,246,.12)", color: "#3B82F6", title: "45 recrues enregistrées", desc: "Promo 2026 · FACI · Camp Gallieni", time: "08:15" },
    { icon: "⏳", bg: "rgba(139,92,246,.12)", color: "#8B5CF6", title: "Dossier retraite complet", desc: "Commandant BROU N. · 32 ans service", time: "07:50" },
  ]

  const alerts = [
    { type: "danger", icon: "❗", title: "142 signalements actifs", desc: "14 en priorité haute" },
    { type: "warning", icon: "⚠️", title: "87 mutations en attente", desc: "Délai moyen : 4.2 jours" },
    { type: "info", icon: "ℹ️", title: "1 284 retraites < 24 mois", desc: "Planification recommandée" },
    { type: "success", icon: "✅", title: "Agents fictifs : 0 détecté", desc: "Audit du 08/06/2026" },
  ]

  return (
    <DashboardLayout>
      <div className="pg-hdr">
        <div>
          <h1>Tableau de Bord National</h1>
          <p>
            Vue consolidée · {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · 5 corps · {totalAgents} agents
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
  <button 
    className="btn btn-outline btn-sm"
    onClick={() => window.print()}
  >
    📥 PDF
  </button>
  <button className="btn btn-primary btn-sm">
    🔄 Actualiser
  </button>
</div>
      </div>

      {/* 6 Stat Cards */}
      <div className="sg" style={{ gridTemplateColumns: "repeat(6,1fr)" }}>
        <div className="sc">
          <div className="sl">Total agents</div>
          <div className="sv">{totalAgents}</div>
          <div className="st up">↑ +1.2% ce mois</div>
          <i className="si">👥</i>
        </div>
        <div className="sc green">
          <div className="sl">Agents actifs</div>
          <div className="sv">{agentsActifs}</div>
          <div className="ss">95.1% du total</div>
          <i className="si">✅</i>
        </div>
        <div className="sc blue">
          <div className="sl">Mutations en cours</div>
          <div className="sv">{totalMutations}</div>
          <div className="st up">↑ 23 cette sem.</div>
          <i className="si">🔄</i>
        </div>
        <div className="sc red">
          <div className="sl">Signalements</div>
          <div className="sv">{totalSignalements}</div>
          <div className="st dn">14 nouveaux</div>
          <i className="si">⚠️</i>
        </div>
        <div className="sc purple">
          <div className="sl">Retraites &lt;24 mois</div>
          <div className="sv">{retraitesProches}</div>
          <div className="ss">Planification requise</div>
          <i className="si">⏳</i>
        </div>
        <div className="sc navy">
          <div className="sl">Promouvables IA</div>
          <div className="sv">{promouvables}</div>
          <div className="ss">Critères atteints</div>
          <i className="si">🏅</i>
        </div>
      </div>

      {/* Grille 2 colonnes */}
      <div className="g2">
        {/* Effectifs par Corps */}
        <div className="card">
          <div className="ch">
            <h3>Effectifs par Corps</h3>
            <button className="btn btn-ghost btn-sm">Détail</button>
          </div>
          <div className="cb">
            {corpsData.map((corps) => {
              const percent = Math.round((corps.count / total) * 100)
              return (
                <div key={corps.key} style={{ marginBottom: 9 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: corps.color }}>
                      {corps.icon} {corps.label}
                    </span>
                    <span className="mono" style={{ color: "#6C757D" }}>
                      {corps.count.toLocaleString()} — {percent}%
                    </span>
                  </div>
                  <div className="pb">
                    <div className="pf" style={{ width: `${percent}%`, background: corps.color }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Activités Récentes */}
        <div className="card">
          <div className="ch">
            <h3>Activités Récentes</h3>
            <span style={{ fontSize: 11, color: "#F4A261", cursor: "pointer" }}>Voir tout →</span>
          </div>
          <div className="cb" style={{ paddingBottom: 8 }}>
            {activities.map((act, i) => (
              <div className="act" key={i}>
                <div className="act-ico" style={{ background: act.bg, color: act.color }}>
                  {act.icon}
                </div>
                <div className="act-body">
                  <strong>{act.title}</strong>
                  <span>{act.desc}</span>
                </div>
                <div className="act-t">{act.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grille 3 colonnes (2+1) */}
      <div className="g3">
        {/* Évolution des Effectifs */}
        <div className="card">
          <div className="ch">
            <h3>Évolution des Effectifs 2019–2026</h3>
          </div>
          <div className="cb">
            <div className="chart">
              {[55, 62, 68, 74, 80, 88, 93, 100].map((h, i) => (
                <div 
                  key={i} 
                  className="bar" 
                  style={{ 
                    height: `${h}%`, 
                    background: i === 7 ? "#F4A261" : "#2D6A4F" 
                  }} 
                />
              ))}
            </div>
            <div className="cls">
              {["2019","2020","2021","2022","2023","2024","2025","2026"].map((year) => (
                <span key={year}>{year}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Alertes Critiques */}
        <div className="card">
          <div className="ch">
            <h3>Alertes Critiques</h3>
          </div>
          <div className="cb" style={{ padding: 12 }}>
            {alerts.map((alert, i) => (
              <div key={i} className={`alert alert-${alert.type}`} style={{ marginBottom: i < alerts.length - 1 ? 10 : 0 }}>
                <span style={{ fontSize: 14 }}>{alert.icon}</span>
                <div>
                  <strong>{alert.title}</strong>
                  <br />
                  <span style={{ fontSize: 11 }}>{alert.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}