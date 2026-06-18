import DashboardLayout from "../../components/layout/DashboardLayout"
import { MapPin } from "lucide-react"

export default function SIGPage() {
  // Données des unités sur la carte
  const unites = [
    { nom: "Abidjan", effectif: "18 420", corps: "Tous corps", left: "38%", top: "52%", color: "#E63946" },
    { nom: "Bouaké", effectif: "8 200", corps: "Gendarmerie", left: "55%", top: "28%", color: "#003087" },
    { nom: "Yamoussoukro", effectif: "4 800", corps: "FACI", left: "50%", top: "44%", color: "#1B4332" },
    { nom: "San-Pédro", effectif: "3 200", corps: "Police", left: "26%", top: "65%", color: "#F4A261" },
    { nom: "Korhogo", effectif: "2 400", corps: "Eaux & Forêts", left: "62%", top: "15%", color: "#2D6A4F" },
  ]

  return (
    <DashboardLayout>
      {/* En-tête */}
      <div className="pg-hdr">
        <div>
          <h1>Carte SIG Nationale</h1>
          <p>Répartition géographique des effectifs FDS</p>
        </div>
      </div>

      {/* Carte */}
      <div className="card">
        <div className="ch">
          <h3>Côte d'Ivoire — Effectifs par région</h3>
          <div style={{ display: "flex", gap: 5 }}>
            <button className="btn btn-primary btn-xs">Effectifs</button>
            <button className="btn btn-outline btn-xs">Postes vacants</button>
            <button className="btn btn-outline btn-xs">Unités</button>
          </div>
        </div>
        <div style={{ padding: 0 }}>
          <div style={{
            background: "linear-gradient(145deg, #e8f5e9, #c8e6c9)",
            borderRadius: "0 0 var(--radius) var(--radius)",
            height: 340,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
            border: "1px solid var(--border)",
            borderTop: "none",
          }}>
            {/* Texte de fond */}
            <div style={{ 
              textAlign: "center", 
              color: "var(--primary)", 
              zIndex: 1, 
              position: "relative" 
            }}>
              <MapPin size={28} style={{ opacity: 0.15, marginBottom: 6 }} />
              <div style={{ fontWeight: 700, fontSize: 11, opacity: 0.4 }}>
                Carte interactive Leaflet / OpenStreetMap
              </div>
              <div style={{ fontSize: 10, opacity: 0.3, marginTop: 2 }}>
                En production : tuiles OSM chargées dynamiquement
              </div>
            </div>

            {/* Marqueurs */}
            {unites.map((unite, i) => (
              <div key={i} style={{
                position: "absolute",
                left: unite.left,
                top: unite.top,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                cursor: "pointer",
                transform: "translate(-50%, -50%)",
              }}>
                <div style={{
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  background: unite.color,
                  border: "2px solid #fff",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                }} />
                <div style={{
                  background: "#fff",
                  border: "1px solid var(--border)",
                  borderRadius: 4,
                  padding: "2px 8px",
                  fontSize: 9,
                  fontWeight: 700,
                  marginTop: 4,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                  whiteSpace: "nowrap",
                }}>
                  {unite.nom} · {unite.effectif}
                </div>
              </div>
            ))}

            {/* Forme de la Côte d'Ivoire (simplifiée) */}
            <div style={{
              position: "absolute",
              inset: 0,
              opacity: 0.05,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 180,
              fontWeight: 900,
              color: "var(--primary)",
              pointerEvents: "none",
            }}>
              🇨🇮
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}