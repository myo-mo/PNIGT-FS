import { useState } from "react"
import type { CategorieSignalement } from "../../types"
import { Link } from "react-router-dom"
import { useSignalStore } from "../../store/signalStore"
import { AlertCircle, MapPin, Camera, Search } from "lucide-react"
import { useNotificationStore } from "../../store/notificationStore"

const categoriesList: Array<{ id: CategorieSignalement; label: string; icon: string; color: string }> = [
  { id: "RACKET", label: "Racket barrage", icon: "🚦", color: "#E63946" },
  { id: "CORRUPTION", label: "Corruption", icon: "💰", color: "#F4A261" },
  { id: "ABUS_AUTORITE", label: "Abus autorité", icon: "👮", color: "#8B5CF6" },
  { id: "VIOLENCE", label: "Violence", icon: "⚔️", color: "#C1121F" },
  { id: "FAVORITISME", label: "Favoritisme", icon: "🎯", color: "#3B82F6" },
  { id: "AUTRE", label: "Autre", icon: "❓", color: "#6C757D" },
]

export default function SignalPage() {
  const [categorie, setCategorie] = useState<CategorieSignalement>("RACKET")
  const [description, setDescription] = useState("")
  const [lieu, setLieu] = useState("")
  const [numero, setNumero] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")
  const addNotification = useNotificationStore((s) => s.addNotification)
  
  const ajouterSignalement = useSignalStore((s) => s.ajouterSignalement)

  function genererNumero() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
    let code = ""
    for (let i = 0; i < 6; i++) {
      code += chars[Math.floor(Math.random() * chars.length)]
    }
    return `SCI-${code}`
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    
    if (!description.trim() || description.length < 10) {
      setError("La description doit contenir au moins 10 caractères.")
      return
    }

    const numeroSuivi = genererNumero()
    
    ajouterSignalement({
      id: Date.now().toString(),
      numeroSuivi,
      categorie,
      description,
      statut: "RECU",
      lieu: lieu || "Non précisé",
      dateCreation: new Date().toISOString(),
    })
    // Notification pour l'admin
addNotification({
  title: "🆕 Nouveau signalement reçu",
  message: `Catégorie : ${categorie} · Lieu : ${lieu || "Non précisé"}`,
  type: "warning",
})

    setNumero(numeroSuivi)
    setSubmitted(true)
    setDescription("")
    setLieu("")
    setError("")

    console.log("✅ Signalement enregistré :", numeroSuivi)
  }

  if (submitted) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#F4F6F9",
        padding: 20,
      }}>
        <div style={{
          maxWidth: 500,
          width: "100%",
          background: "#fff",
          borderRadius: 16,
          padding: 40,
          boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
          textAlign: "center",
        }}>
          <div style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: "#D8F3DC",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
            fontSize: 32,
          }}>
            ✅
          </div>
          <h2 style={{ color: "#1B4332", marginBottom: 8 }}>Signalement enregistré !</h2>
          <p style={{ color: "#6C757D", fontSize: 14, marginBottom: 16 }}>
            Votre signalement a bien été pris en compte.
          </p>
          <div style={{
            background: "#F8F9FA",
            padding: 16,
            borderRadius: 8,
            marginBottom: 20,
          }}>
            <div style={{ fontSize: 12, color: "#6C757D", marginBottom: 4 }}>
              Numéro de suivi
            </div>
            <div style={{
              fontSize: 24,
              fontWeight: 900,
              fontFamily: "monospace",
              color: "#1B4332",
              letterSpacing: 2,
            }}>
              {numero}
            </div>
          </div>
          
          {/* Bouton Suivre mon signalement */}
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <Link 
              to="/signal/suivi" 
              className="btn btn-primary"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Search size={16} /> Suivre mon signalement
            </Link>
            <button 
              onClick={() => setSubmitted(false)} 
              className="btn btn-outline"
            >
              📝 Nouveau signalement
            </button>
          </div>
        </div>
      </div>
    )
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
        maxWidth: 720,
        width: "100%",
        background: "#fff",
        borderRadius: 16,
        padding: 32,
        boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
      }}>
        {/* En-tête */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>🛡️</div>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: "#1B4332", margin: 0 }}>
            SIGNAL-CI
          </h1>
          <p style={{ color: "#6C757D", fontSize: 14, marginTop: 4 }}>
            Signalez anonymement corruption, racket ou abus d'autorité
          </p>
          <div style={{
            display: "flex",
            gap: 8,
            justifyContent: "center",
            marginTop: 10,
            flexWrap: "wrap",
          }}>
            <span style={{
              background: "#D8F3DC",
              color: "#1B4332",
              padding: "4px 12px",
              borderRadius: 20,
              fontSize: 11,
              fontWeight: 700,
            }}>
              🔒 100% Anonyme
            </span>
            <span style={{
              background: "#EFF6FF",
              color: "#1D4ED8",
              padding: "4px 12px",
              borderRadius: 20,
              fontSize: 11,
              fontWeight: 700,
            }}>
              📱 Sans inscription
            </span>
            <span style={{
              background: "#FFF8E7",
              color: "#92400E",
              padding: "4px 12px",
              borderRadius: 20,
              fontSize: 11,
              fontWeight: 700,
            }}>
              ⚡ Traitement &lt; 48h
            </span>
          </div>
        </div>

        {/* Lien Suivre mon signalement (en haut) */}
        <div style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: 16,
        }}>
          <Link 
            to="/signal/suivi" 
            style={{
              fontSize: 13,
              color: "#1B4332",
              fontWeight: 600,
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              padding: "6px 12px",
              borderRadius: 6,
              background: "#F4F6F9",
            }}
          >
            <Search size={14} /> Suivre mon signalement
          </Link>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit}>
          {/* Catégories */}
          <div style={{ marginBottom: 16 }}>
            <label style={{
              display: "block",
              fontSize: 11,
              fontWeight: 700,
              color: "#6C757D",
              textTransform: "uppercase",
              letterSpacing: 0.5,
              marginBottom: 8,
            }}>
              Catégorie
            </label>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 8,
            }}>
              {categoriesList.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategorie(cat.id)}
                  style={{
                    padding: "10px 8px",
                    borderRadius: 8,
                    border: categorie === cat.id ? `2px solid ${cat.color}` : "1px solid #DEE2E6",
                    background: categorie === cat.id ? `${cat.color}10` : "#fff",
                    cursor: "pointer",
                    textAlign: "center",
                    transition: "0.15s",
                  }}
                >
                  <div style={{ fontSize: 20 }}>{cat.icon}</div>
                  <div style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: categorie === cat.id ? cat.color : "#6C757D",
                    marginTop: 2,
                  }}>
                    {cat.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Lieu */}
          <div style={{ marginBottom: 14 }}>
            <label style={{
              display: "block",
              fontSize: 11,
              fontWeight: 700,
              color: "#6C757D",
              textTransform: "uppercase",
              letterSpacing: 0.5,
              marginBottom: 4,
            }}>
              <MapPin size={12} style={{ display: "inline", marginRight: 4 }} />
              Lieu
            </label>
            <input
              type="text"
              value={lieu}
              onChange={(e) => setLieu(e.target.value)}
              placeholder="Barrage PK18, Autoroute du Nord"
              style={{
                width: "100%",
                padding: "10px 14px",
                border: "1px solid #DEE2E6",
                borderRadius: 8,
                fontSize: 13,
                outline: "none",
                fontFamily: "inherit",
              }}
            />
          </div>

          {/* Description */}
          <div style={{ marginBottom: 14 }}>
            <label style={{
              display: "block",
              fontSize: 11,
              fontWeight: 700,
              color: "#6C757D",
              textTransform: "uppercase",
              letterSpacing: 0.5,
              marginBottom: 4,
            }}>
              Description de l'incident
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Décrivez l'incident : lieu, date, agent(s) impliqué(s) si possible…"
              rows={5}
              style={{
                width: "100%",
                padding: "10px 14px",
                border: "1px solid #DEE2E6",
                borderRadius: 8,
                fontSize: 13,
                outline: "none",
                fontFamily: "inherit",
                resize: "vertical",
                minHeight: 80,
              }}
            />
          </div>

          {/* Erreur */}
          {error && (
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "#FEF2F2",
              border: "1px solid #E63946",
              borderRadius: 8,
              padding: "10px 14px",
              marginBottom: 14,
              color: "#B91C1C",
              fontSize: 13,
            }}>
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          {/* Upload (optionnel) */}
          <div style={{
            border: "2px dashed #DEE2E6",
            borderRadius: 8,
            padding: 14,
            textAlign: "center",
            color: "#ADB5BD",
            fontSize: 12,
            cursor: "pointer",
            marginBottom: 14,
          }}>
            <Camera size={18} style={{ display: "block", margin: "0 auto 4px" }} />
            Ajouter une photo / preuve (optionnel)
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-danger"
            style={{
              width: "100%",
              padding: "12px",
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            📤 Soumettre mon signalement
          </button>
        </form>

        {/* Footer */}
        <div style={{
          marginTop: 20,
          paddingTop: 16,
          borderTop: "1px solid #DEE2E6",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 8,
        }}>
          <Link to="/signal/suivi" style={{
            fontSize: 12,
            color: "#1B4332",
            fontWeight: 600,
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
          }}>
            <Search size={14} /> Suivre mon signalement
          </Link>
          <Link to="/" style={{
            fontSize: 12,
            color: "#6C757D",
            textDecoration: "none",
          }}>
            ← Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  )
}