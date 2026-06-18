import DashboardLayout from "../../components/layout/DashboardLayout"
import { AGENTS } from "../../data/mock"
import { Bot, CheckCircle, XCircle } from "lucide-react"

export default function PromotionsPage() {
  // Pour la démo, on prend les 2 premiers agents comme "promouvables"
  const promouvables = AGENTS.slice(0, 2).map(agent => ({
    ...agent,
    gradeActuel: agent.grade,
    nouveauGrade: agent.grade === "Capitaine" ? "Commandant" : 
                   agent.grade === "Inspecteur" ? "Commissaire" :
                   agent.grade === "Lieutenant-Colonel" ? "Colonel" :
                   agent.grade === "Agent technique" ? "Ingénieur" :
                   agent.grade === "Sergent-Chef" ? "Adjudant" : "Grade supérieur",
    anciennete: new Date().getFullYear() - new Date(agent.dateRecrutement).getFullYear(),
    formations: agent.formationsSuivies?.length || 0,
    notation: "A",
    criteres: {
      anciennete: true,
      formations: true,
      notation: true,
      sanction: true,
    }
  }))

  const totalPromouvables = promouvables.length

  return (
    <DashboardLayout>
      {/* En-tête */}
      <div className="pg-hdr">
        <div>
          <h1>Promotions — Moteur IA</h1>
          <p>{totalPromouvables} agents éligibles détectés automatiquement</p>
        </div>
        <button className="btn btn-primary btn-sm">
          <Bot size={14} /> Relancer analyse IA
        </button>
      </div>

      {/* Alerte IA */}
      <div className="alert alert-info">
        <Bot size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>Moteur IA actif</strong> — Critères vérifiés : ancienneté minimale, formations obligatoires, absence de sanction &lt; 2 ans, notation ≥ B sur 2 derniers cycles.
        </div>
      </div>

      {/* Liste des promouvables */}
      {promouvables.map((agent) => (
        <div key={agent.id} className="prom" style={{
          border: "1px solid var(--border)",
          borderRadius: 9,
          padding: 13,
          background: "var(--surface-2)",
          display: "flex",
          alignItems: "center",
          gap: 12,
          transition: "0.15s",
          marginBottom: 10,
        }}>
          {/* Avatar */}
          <div style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: agent.corps === "POL" ? "var(--police)" :
                        agent.corps === "GEN" ? "var(--gend)" :
                        agent.corps === "FAC" ? "var(--faci)" :
                        agent.corps === "EAF" ? "var(--eaux)" : "var(--pcivile)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: 12,
            fontWeight: 800,
            flexShrink: 0,
          }}>
            {agent.nom[0]}{agent.prenoms[0]}
          </div>

          {/* Infos */}
          <div style={{ flex: 1 }}>
            <strong style={{ display: "block", fontSize: 12, fontWeight: 800 }}>
              {agent.nom} {agent.prenoms} · {agent.matricule} · {agent.corps === "POL" ? "Police Nationale" :
                agent.corps === "GEN" ? "Gendarmerie" :
                agent.corps === "FAC" ? "FACI" :
                agent.corps === "EAF" ? "Eaux et Forêts" : "Protection Civile"}
            </strong>
            <span style={{ fontSize: 10, color: "var(--text-2)" }}>
              {agent.gradeActuel} → {agent.nouveauGrade} · {agent.anciennete} ans · {agent.formations} formations · Notation {agent.notation}
            </span>
            <div style={{ display: "flex", gap: 4, marginTop: 4, flexWrap: "wrap" }}>
              <span style={{
                padding: "2px 6px",
                borderRadius: 4,
                fontSize: 9,
                fontWeight: 700,
                background: "var(--primary-pale)",
                color: "var(--primary)",
                display: "inline-flex",
                alignItems: "center",
                gap: 3,
              }}>
                <CheckCircle size={10} /> ✓ Ancienneté {agent.anciennete} ans
              </span>
              <span style={{
                padding: "2px 6px",
                borderRadius: 4,
                fontSize: 9,
                fontWeight: 700,
                background: "var(--primary-pale)",
                color: "var(--primary)",
                display: "inline-flex",
                alignItems: "center",
                gap: 3,
              }}>
                <CheckCircle size={10} /> ✓ Formations complètes
              </span>
              <span style={{
                padding: "2px 6px",
                borderRadius: 4,
                fontSize: 9,
                fontWeight: 700,
                background: "var(--primary-pale)",
                color: "var(--primary)",
                display: "inline-flex",
                alignItems: "center",
                gap: 3,
              }}>
                <CheckCircle size={10} /> ✓ Notation {agent.notation}
              </span>
              <span style={{
                padding: "2px 6px",
                borderRadius: 4,
                fontSize: 9,
                fontWeight: 700,
                background: "var(--primary-pale)",
                color: "var(--primary)",
                display: "inline-flex",
                alignItems: "center",
                gap: 3,
              }}>
                <CheckCircle size={10} /> ✓ Aucune sanction
              </span>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: 6 }}>
            <button className="btn btn-success btn-sm">
              <CheckCircle size={14} /> Valider
            </button>
            <button className="btn btn-outline btn-sm">
              Reporter
            </button>
          </div>
        </div>
      ))}

      {/* Exemple d'agent non éligible */}
      <div className="prom" style={{
        border: "1px solid var(--border)",
        borderRadius: 9,
        padding: 13,
        background: "var(--surface-2)",
        display: "flex",
        alignItems: "center",
        gap: 12,
        transition: "0.15s",
        marginBottom: 10,
        opacity: 0.6,
      }}>
        <div style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          background: "var(--gend)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: 12,
          fontWeight: 800,
          flexShrink: 0,
        }}>
          YB
        </div>
        <div style={{ flex: 1 }}>
          <strong style={{ display: "block", fontSize: 12, fontWeight: 800 }}>
            YOBOUÉ Brice · GND-2014-07832 · Gendarmerie
          </strong>
          <span style={{ fontSize: 10, color: "var(--text-2)" }}>
            Brigadier Chef → Adjudant · 12 ans · 3 formations
          </span>
          <div style={{ display: "flex", gap: 4, marginTop: 4, flexWrap: "wrap" }}>
            <span style={{
              padding: "2px 6px",
              borderRadius: 4,
              fontSize: 9,
              fontWeight: 700,
              background: "var(--primary-pale)",
              color: "var(--primary)",
              display: "inline-flex",
              alignItems: "center",
              gap: 3,
            }}>
              <CheckCircle size={10} /> ✓ Ancienneté 5 ans
            </span>
            <span style={{
              padding: "2px 6px",
              borderRadius: 4,
              fontSize: 9,
              fontWeight: 700,
              background: "#FEF2F2",
              color: "var(--danger)",
              display: "inline-flex",
              alignItems: "center",
              gap: 3,
            }}>
              <XCircle size={10} /> ✗ Formation tactique manquante
            </span>
            <span style={{
              padding: "2px 6px",
              borderRadius: 4,
              fontSize: 9,
              fontWeight: 700,
              background: "var(--primary-pale)",
              color: "var(--primary)",
              display: "inline-flex",
              alignItems: "center",
              gap: 3,
            }}>
              <CheckCircle size={10} /> ✓ Notation B+
            </span>
            <span style={{
              padding: "2px 6px",
              borderRadius: 4,
              fontSize: 9,
              fontWeight: 700,
              background: "var(--primary-pale)",
              color: "var(--primary)",
              display: "inline-flex",
              alignItems: "center",
              gap: 3,
            }}>
              <CheckCircle size={10} /> ✓ Aucune sanction
            </span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <button className="btn btn-outline btn-sm" disabled style={{ opacity: 0.4 }}>
            Incomplet
          </button>
          <button className="btn btn-accent btn-sm">
            Inscrire formation
          </button>
        </div>
      </div>
    </DashboardLayout>
  )
}