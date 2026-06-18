import { useState } from "react"
import type { Signalement } from "../../types"
import { Link } from "react-router-dom"
import { useSignalStore } from "../../store/signalStore"
import { Search, ArrowLeft, AlertCircle, CheckCircle, Clock } from "lucide-react"

export default function SignalTrackingPage() {
  const [numero, setNumero] = useState("")
  const [resultat, setResultat] = useState<Signalement | null>(null)
  const [error, setError] = useState("")
  
  const signalements = useSignalStore((s) => s.signalements)

  function rechercher(e: React.FormEvent) {
    e.preventDefault()
    
    if (!numero.trim()) {
      setError("Veuillez entrer un numéro de suivi.")
      return
    }

    const signalement = signalements.find(
      (s) => s.numeroSuivi.toUpperCase() === numero.toUpperCase()
    )

    if (signalement) {
      setResultat(signalement)
      setError("")
    } else {
      setResultat(null)
      setError("Aucun signalement trouvé avec ce numéro.")
    }
  }

  const getStatutBadge = (statut: string) => {
    switch(statut) {
      case "RECU": return <span className="badge badge-blue">📩 Reçu</span>
      case "EN_ENQUETE": return <span className="badge badge-pending">🔍 En enquête</span>
      case "CLOTURE": return <span className="badge badge-active">✅ Clôturé</span>
      default: return <span className="badge badge-gray">{statut}</span>
    }
  }

  const getStatutIcon = (statut: string) => {
    switch(statut) {
      case "RECU": return <Clock size={24} color="#3B82F6" />
      case "EN_ENQUETE": return <Search size={24} color="#F4A261" />
      case "CLOTURE": return <CheckCircle size={24} color="#52B788" />
      default: return <AlertCircle size={24} color="#6C757D" />
    }
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#F4F6F9",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 20,
    }}>
      <div style={{
        maxWidth: 600,
        width: "100%",
        background: "#fff",
        borderRadius: 16,
        padding: 32,
        boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
      }}>
        {/* Bouton retour */}
        <Link 
          to="/signal" 
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontSize: 13,
            color: "#6C757D",
            textDecoration: "none",
            marginBottom: 20,
            padding: "4px 8px",
            borderRadius: 6,
            transition: "0.15s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#F4F6F9"
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent"
          }}
        >
          <ArrowLeft size={16} /> Retour
        </Link>

        <h1 style={{ fontSize: 24, fontWeight: 800, color: "#1B4332", margin: "0 0 8px" }}>
          🔍 Suivi d'un signalement
        </h1>
        <p style={{ color: "#6C757D", fontSize: 14, marginBottom: 24 }}>
          Entrez le numéro de suivi reçu lors de votre signalement.
        </p>

        {/* Formulaire de recherche */}
        <form onSubmit={rechercher} style={{ display: "flex", gap: 10 }}>
          <input
            type="text"
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
            placeholder="SCI-XXXXXX"
            style={{
              flex: 1,
              padding: "12px 16px",
              border: "1px solid #DEE2E6",
              borderRadius: 8,
              fontSize: 16,
              fontFamily: "monospace",
              letterSpacing: 2,
              outline: "none",
              textTransform: "uppercase",
            }}
          />
          <button
            type="submit"
            className="btn btn-primary"
            style={{ padding: "12px 24px" }}
          >
            <Search size={18} /> Rechercher
          </button>
        </form>

        {/* Erreur */}
        {error && (
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "#FEF2F2",
            border: "1px solid #E63946",
            borderRadius: 8,
            padding: "12px 16px",
            marginTop: 16,
            color: "#B91C1C",
            fontSize: 13,
          }}>
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* Résultat */}
        {resultat && (
          <div style={{
            marginTop: 24,
            padding: 20,
            background: "#F8F9FA",
            borderRadius: 12,
            border: "1px solid #DEE2E6",
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 16,
            }}>
              {getStatutIcon(resultat.statut)}
              <div>
                <div style={{ fontSize: 18, fontWeight: 800, fontFamily: "monospace", color: "#1B4332" }}>
                  {resultat.numeroSuivi}
                </div>
                <div style={{ marginTop: 4 }}>
                  {getStatutBadge(resultat.statut)}
                </div>
              </div>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
            }}>
              <div>
                <div style={{ fontSize: 11, color: "#6C757D", fontWeight: 700, textTransform: "uppercase" }}>
                  Catégorie
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>
                  {resultat.categorie}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: "#6C757D", fontWeight: 700, textTransform: "uppercase" }}>
                  Lieu
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>
                  {resultat.lieu || "Non précisé"}
                </div>
              </div>
            </div>

            <div style={{ marginTop: 12 }}>
              <div style={{ fontSize: 11, color: "#6C757D", fontWeight: 700, textTransform: "uppercase" }}>
                Description
              </div>
              <div style={{ fontSize: 13, marginTop: 2, color: "#212529" }}>
                {resultat.description}
              </div>
            </div>

            <div style={{ marginTop: 12 }}>
              <div style={{ fontSize: 11, color: "#6C757D", fontWeight: 700, textTransform: "uppercase" }}>
                Date de dépôt
              </div>
              <div style={{ fontSize: 13, marginTop: 2 }}>
                {new Date(resultat.dateCreation).toLocaleString('fr-FR', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            </div>
          </div>
        )}

        {/* Lien pour faire un nouveau signalement */}
        <div style={{
          marginTop: 24,
          paddingTop: 16,
          borderTop: "1px solid #DEE2E6",
          textAlign: "center",
        }}>
          <Link to="/signal" style={{
            fontSize: 13,
            color: "#1B4332",
            fontWeight: 600,
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          }}>
            📝 Faire un nouveau signalement
          </Link>
        </div>
      </div>
    </div>
  )
}