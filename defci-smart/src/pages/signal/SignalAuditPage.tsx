import { useState, useEffect } from "react"
import type { Signalement } from "../../types"
import DashboardLayout from "../../components/layout/DashboardLayout"
import { useSignalStore } from "../../store/signalStore"
import { Eye, Filter, RefreshCw, Search } from "lucide-react"

export default function SignalAuditPage() {
  const signalements = useSignalStore((s) => s.signalements)
  const mettreAJourStatut = useSignalStore((s) => s.mettreAJourStatut)
  const [filtre, setFiltre] = useState("TOUS")
  const [searchQuery, setSearchQuery] = useState("")
  const [filtreCategorie, setFiltreCategorie] = useState("TOUS")
  const [selectedSignal, setSelectedSignal] = useState<Signalement | null>(null)
  const [nowThreshold, setNowThreshold] = useState<number>(Infinity)

  // Statistiques
  const total = signalements.length
  const recus = signalements.filter(s => s.statut === "RECU").length
  const enquete = signalements.filter(s => s.statut === "EN_ENQUETE").length
  const clotures = signalements.filter(s => s.statut === "CLOTURE").length

  // Filtrage avec sécurité
  const signalementsFiltres = signalements.filter((s) => {
    try {
      const matchStatut = filtre === "TOUS" || s.statut === filtre
      const matchCategorie = filtreCategorie === "TOUS" || s.categorie === filtreCategorie
      
      const numeroSuivi = s.numeroSuivi || ""
      const lieu = s.lieu || ""
      const description = s.description || ""
      const searchLower = searchQuery.toLowerCase()
      
      const matchSearch = 
        numeroSuivi.toLowerCase().includes(searchLower) ||
        lieu.toLowerCase().includes(searchLower) ||
        description.toLowerCase().includes(searchLower)
      
      return matchStatut && matchCategorie && matchSearch
    } catch (error) {
      console.error("Erreur de filtrage:", error)
      return true
    }
  })

  // Fonction pour changer le statut avec mise à jour immédiate
  const handleChangerStatut = (id: string, nouveauStatut: string) => {
    console.log("🔄 Changement de statut:", id, "→", nouveauStatut)
    mettreAJourStatut(id, nouveauStatut as Signalement["statut"])
    // Fermer la modale si elle est ouverte
    if (selectedSignal && selectedSignal.id === id) {
      setSelectedSignal(null)
    }
  }

  useEffect(() => {
    // Définir le seuil 'nouveau' juste après le rendu initial (éviter setState synchrone)
    const t = setTimeout(() => setNowThreshold(Date.now() - 3600000), 0)
    return () => clearTimeout(t)
  }, [])

  const getStatutBadge = (statut: string) => {
    switch(statut) {
      case "RECU": return <span className="badge badge-blue">📩 Reçu</span>
      case "EN_ENQUETE": return <span className="badge badge-pending">🔍 En enquête</span>
      case "CLOTURE": return <span className="badge badge-active">✅ Clôturé</span>
      default: return <span className="badge badge-gray">{statut}</span>
    }
  }

  const getCategorieBadge = (categorie: string) => {
    const colors: Record<string, { bg: string, color: string, icon: string }> = {
      "RACKET": { bg: "#FEF2F2", color: "#B91C1C", icon: "🚦" },
      "CORRUPTION": { bg: "#FFF8E7", color: "#92400E", icon: "💰" },
      "ABUS_AUTORITE": { bg: "#F5F3FF", color: "#5B21B6", icon: "👮" },
      "VIOLENCE": { bg: "#FEF2F2", color: "#B91C1C", icon: "⚔️" },
      "FAVORITISME": { bg: "#EFF6FF", color: "#1D4ED8", icon: "🎯" },
      "AUTRE": { bg: "#F3F4F6", color: "#374151", icon: "❓" },
    }
    const style = colors[categorie] || colors["AUTRE"]
    return (
      <span style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "2px 8px",
        borderRadius: 4,
        fontSize: 10,
        fontWeight: 700,
        background: style.bg,
        color: style.color,
      }}>
        {style.icon} {categorie}
      </span>
    )
  }

  return (
    <DashboardLayout>
      {/* En-tête */}
      <div className="pg-hdr">
        <div>
          <h1>Dashboard Auditeur — SIGNAL-CI</h1>
          <p>{total} signalements · {recus} nouveaux · {enquete} en enquête</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button 
            className="btn btn-primary btn-sm"
            onClick={() => window.location.reload()}
          >
            <RefreshCw size={14} /> Actualiser
          </button>
          <button className="btn btn-outline btn-sm">
            <Filter size={14} /> Filtrer
          </button>
        </div>
      </div>

      {/* 4 StatCards */}
      <div className="sg" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
        <div className="sc red">
          <div className="sl">Nouveaux 24h</div>
          <div className="sv">{recus}</div>
        </div>
        <div className="sc">
          <div className="sl">En enquête</div>
          <div className="sv">{enquete}</div>
        </div>
        <div className="sc green">
          <div className="sl">Résolus ce mois</div>
          <div className="sv">{clotures}</div>
        </div>
        <div className="sc blue">
          <div className="sl">Sanctions</div>
          <div className="sv">0</div>
        </div>
      </div>

      {/* Barre de recherche et filtres */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        marginBottom: 16,
      }}>
        {/* Barre de recherche */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: "var(--surface-2)",
          border: "1px solid var(--border)",
          borderRadius: 8,
          padding: "4px 14px",
        }}>
          <Search size={18} color="#ADB5BD" />
          <input
            type="text"
            placeholder="Rechercher par numéro, lieu ou description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 0",
              border: "none",
              background: "transparent",
              fontSize: 13,
              fontFamily: "var(--font)",
              outline: "none",
              color: "var(--text)",
            }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              style={{
                background: "none",
                border: "none",
                color: "#ADB5BD",
                cursor: "pointer",
                fontSize: 16,
                padding: "4px",
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Filtres */}
        <div style={{
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
          alignItems: "center",
        }}>
          <button 
            onClick={() => setFiltre("TOUS")}
            className={`btn ${filtre === "TOUS" ? "btn-primary" : "btn-outline"} btn-sm`}
          >
            Tous ({total})
          </button>
          <button 
            onClick={() => setFiltre("RECU")}
            className={`btn ${filtre === "RECU" ? "btn-primary" : "btn-outline"} btn-sm`}
          >
            📩 Reçus ({recus})
          </button>
          <button 
            onClick={() => setFiltre("EN_ENQUETE")}
            className={`btn ${filtre === "EN_ENQUETE" ? "btn-primary" : "btn-outline"} btn-sm`}
          >
            🔍 En enquête ({enquete})
          </button>
          <button 
            onClick={() => setFiltre("CLOTURE")}
            className={`btn ${filtre === "CLOTURE" ? "btn-primary" : "btn-outline"} btn-sm`}
          >
            ✅ Clôturés ({clotures})
          </button>

          <div style={{ width: 1, height: 24, background: "var(--border)", margin: "0 4px" }} />

          <select
            value={filtreCategorie}
            onChange={(e) => setFiltreCategorie(e.target.value)}
            style={{
              padding: "6px 12px",
              border: "1px solid var(--border)",
              borderRadius: 6,
              fontSize: 11,
              outline: "none",
              fontFamily: "var(--font)",
              background: "var(--surface-2)",
            }}
          >
            <option value="TOUS">Toutes catégories</option>
            <option value="RACKET">🚦 Racket</option>
            <option value="CORRUPTION">💰 Corruption</option>
            <option value="ABUS_AUTORITE">👮 Abus autorité</option>
            <option value="VIOLENCE">⚔️ Violence</option>
            <option value="FAVORITISME">🎯 Favoritisme</option>
            <option value="AUTRE">❓ Autre</option>
          </select>
        </div>
      </div>

      {/* Compteur de résultats */}
      <div style={{
        fontSize: 12,
        color: "var(--text-2)",
        marginBottom: 8,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <span>{signalementsFiltres.length} résultat{signalementsFiltres.length > 1 ? "s" : ""} trouvé{signalementsFiltres.length > 1 ? "s" : ""}</span>
        {searchQuery && (
          <span style={{ fontSize: 11, color: "var(--text-3)" }}>
            Recherche : "{searchQuery}"
          </span>
        )}
      </div>

      {/* Tableau */}
      <div className="card">
        <div className="ch">
          <h3>Signalements récents</h3>
        </div>
        <table>
          <thead>
            <tr>
              <th>N° Suivi</th>
              <th>Catégorie</th>
              <th>Lieu</th>
              <th>Date</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {signalementsFiltres.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", padding: 30, color: "#6C757D" }}>
                  {searchQuery ? (
                    <>Aucun signalement trouvé pour "<strong>{searchQuery}</strong>"</>
                  ) : (
                    "Aucun signalement trouvé"
                  )}
                </td>
              </tr>
            ) : (
              signalementsFiltres.map((s) => (
                <tr key={s.id}>
                  <td className="mono" style={{ fontSize: 11, fontWeight: 700 }}>
                    {s.numeroSuivi}
                    {new Date(s.dateCreation).getTime() > nowThreshold && (
                      <span style={{
                        background: "#E63946",
                        color: "#fff",
                        fontSize: 8,
                        fontWeight: 800,
                        padding: "2px 8px",
                        borderRadius: 4,
                        marginLeft: 8,
                        animation: "pulse 1.5s ease-in-out infinite",
                      }}>
                        NOUVEAU
                      </span>
                    )}
                  </td>
                  <td>{getCategorieBadge(s.categorie)}</td>
                  <td style={{ fontSize: 11 }}>{s.lieu || "Non précisé"}</td>
                  <td className="mono" style={{ fontSize: 11 }}>
                    {new Date(s.dateCreation).toLocaleDateString('fr-FR')}
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 4, alignItems: "center", flexWrap: "wrap" }}>
                      {getStatutBadge(s.statut)}
                      {s.statut === "RECU" && (
                        <button
                          onClick={() => handleChangerStatut(s.id, "EN_ENQUETE")}
                          className="btn btn-accent btn-xs"
                          style={{ padding: "2px 8px", fontSize: 9 }}
                        >
                          Démarrer
                        </button>
                      )}
                      {s.statut === "EN_ENQUETE" && (
                        <button
                          onClick={() => handleChangerStatut(s.id, "CLOTURE")}
                          className="btn btn-success btn-xs"
                          style={{ padding: "2px 8px", fontSize: 9 }}
                        >
                          Clôturer
                        </button>
                      )}
                    </div>
                  </td>
                  <td>
                    <button 
                      className="btn btn-primary btn-xs"
                      onClick={() => setSelectedSignal(s)}
                    >
                      <Eye size={12} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Modale de détail */}
        {selectedSignal && (
          <div style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
          }}
          onClick={() => setSelectedSignal(null)}
          >
            <div style={{
              background: "#fff",
              borderRadius: 16,
              maxWidth: 600,
              width: "100%",
              maxHeight: "80vh",
              overflow: "auto",
              padding: 32,
              boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
            >
              {/* Bouton fermer */}
              <button
                onClick={() => setSelectedSignal(null)}
                style={{
                  position: "absolute",
                  top: 12,
                  right: 16,
                  background: "none",
                  border: "none",
                  fontSize: 24,
                  cursor: "pointer",
                  color: "#6C757D",
                }}
              >
                ✕
              </button>

              <h2 style={{ fontSize: 20, fontWeight: 800, color: "#1B4332", marginBottom: 4 }}>
                📋 Détail du signalement
              </h2>
              <p style={{ fontSize: 13, color: "#6C757D", marginBottom: 20 }}>
                {selectedSignal.numeroSuivi}
              </p>

              <div style={{ display: "grid", gap: 14 }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#6C757D", textTransform: "uppercase", letterSpacing: 0.5 }}>
                    Catégorie
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>
                    {selectedSignal.categorie}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#6C757D", textTransform: "uppercase", letterSpacing: 0.5 }}>
                    Lieu
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>
                    {selectedSignal.lieu || "Non précisé"}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#6C757D", textTransform: "uppercase", letterSpacing: 0.5 }}>
                    Statut actuel
                  </div>
                  <div style={{ marginTop: 4 }}>
                    {getStatutBadge(selectedSignal.statut)}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#6C757D", textTransform: "uppercase", letterSpacing: 0.5 }}>
                    Description complète
                  </div>
                  <div style={{
                    fontSize: 14,
                    lineHeight: 1.6,
                    marginTop: 4,
                    padding: 14,
                    background: "#F8F9FA",
                    borderRadius: 8,
                    border: "1px solid #DEE2E6",
                    whiteSpace: "pre-wrap",
                    maxHeight: 200,
                    overflow: "auto",
                  }}>
                    {selectedSignal.description || "Aucune description fournie"}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#6C757D", textTransform: "uppercase", letterSpacing: 0.5 }}>
                    Date de dépôt
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>
                    {new Date(selectedSignal.dateCreation).toLocaleString('fr-FR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>

                {/* Actions dans la modale */}
                <div style={{ display: "flex", gap: 8, marginTop: 8, paddingTop: 16, borderTop: "1px solid #DEE2E6", flexWrap: "wrap" }}>
                  {selectedSignal.statut === "RECU" && (
                    <button
                      onClick={() => handleChangerStatut(selectedSignal.id, "EN_ENQUETE")}
                      className="btn btn-accent"
                      style={{ padding: "10px 18px" }}
                    >
                      🔍 Démarrer l'enquête
                    </button>
                  )}
                  {selectedSignal.statut === "EN_ENQUETE" && (
                    <button
                      onClick={() => handleChangerStatut(selectedSignal.id, "CLOTURE")}
                      className="btn btn-success"
                      style={{ padding: "10px 18px" }}
                    >
                      ✅ Clôturer le signalement
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedSignal(null)}
                    className="btn btn-outline"
                    style={{ padding: "10px 18px" }}
                  >
                    Fermer
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}