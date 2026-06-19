import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuthStore } from "../../store/authStore"
import { LOGINS } from "../../data/mock"
import { Shield, Eye, EyeOff, AlertCircle } from "lucide-react"
import { generateOtp } from "../../utils/otp"
import { useOtpStore } from "../../store/otpStore"
import logoCI from "../../assets/logo-ci.jpeg"  // ou .svg, .jpg

export default function LoginPage() {
  const [matricule, setMatricule] = useState("")
  const [password, setPassword] = useState("")
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const login = useAuthStore((s) => s.login)
  const navigate = useNavigate()
  const setOtp = useOtpStore((s) => s.setOtp)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setTimeout(() => {
      const entry = LOGINS[matricule]

      if (entry && entry.password === password) {
        const otp = generateOtp()
        setOtp(otp, entry.user.role)
        alert(`Code OTP DEMO : ${otp}`)
        login(entry.user)
        navigate("/otp")
      } else {
        setError("Matricule ou mot de passe incorrect.")
      }
      setLoading(false)
    }, 800)
  }

  const fillDemo = (mat: string, pass: string) => {
    setMatricule(mat)
    setPassword(pass)
    setError("")
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", fontFamily: "Inter, sans-serif" }}>
      {/* PARTIE GAUCHE - VERTE */}
      <div style={{
        flex: 1,
        background: "#1B4332",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: 48,
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Effets de fond */}
        <div style={{
          position: "absolute",
          top: -80,
          left: -80,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.04)",
        }} />
        <div style={{
          position: "absolute",
          bottom: -60,
          right: -60,
          width: 250,
          height: 250,
          borderRadius: "50%",
          background: "rgba(244,162,97,0.1)",
        }} />

        <div style={{ position: "relative", textAlign: "center", maxWidth: 360 }}>
          {/* Logo */}
          {/* Logo - sans fond, plus grand */}
<div style={{
  width: 120,           // ← plus grand
  height: 120,          // ← plus grand
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  margin: "0 auto 12px",
}}>
  <img 
    src={logoCI} 
    alt="Logo Côte d'Ivoire" 
    style={{ 
      width: "100%", 
      height: "100%", 
      objectFit: "contain",
    }} 
  />
</div>

          {/* DRAPEAU CI - AJOUTÉ */}
          <div style={{
            display: "flex",
            gap: "4px",
            width: "120px",
            margin: "0 auto 16px",
            borderRadius: "4px",
            overflow: "hidden",
          }}>
            <div style={{ flex: 1, height: "6px", background: "#F4821F" }} />
            <div style={{ flex: 1, height: "6px", background: "#FFFFFF" }} />
            <div style={{ flex: 1, height: "6px", background: "#009A44" }} />
          </div>

          <div style={{ color: "#F4A261", fontSize: 11, fontWeight: 700, letterSpacing: 3, marginBottom: 8 }}>
            REPUBLIQUE DE COTE D'IVOIRE
          </div>
          <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 700, lineHeight: 1.3, margin: "0 0 12px" }}>
            DEFCI-SMART
          </h1>
          <p style={{ color: "#D8F3DC", fontSize: 15, lineHeight: 1.6, margin: "0 0 12px" }}>
            Défense & Sécurité Numérique Intelligente de Côte d'Ivoire
          </p>
          <p style={{ color: "rgba(216,243,220,0.6)", fontSize: 13, fontStyle: "italic" }}>
            "Un matricule. Un dossier. Une traçabilité totale."
          </p>

          {/* CORPS FDS - AJOUTÉ */}
          <div style={{
            display: "flex",
            gap: 6,
            justifyContent: "center",
            marginTop: 32,
            flexWrap: "wrap",
          }}>
            <span style={{
              background: "#1B4332",
              color: "#fff",
              fontSize: 10,
              fontWeight: 600,
              padding: "3px 10px",
              borderRadius: 100,
              border: "1px solid rgba(255,255,255,0.15)",
            }}>Forces Armées (FACI) — ~22 000</span>
            <span style={{
              background: "#003087",
              color: "#fff",
              fontSize: 10,
              fontWeight: 600,
              padding: "3px 10px",
              borderRadius: 100,
              border: "1px solid rgba(255,255,255,0.15)",
            }}>Gendarmerie — ~15 000</span>
            <span style={{
              background: "#1A1A2E",
              color: "#fff",
              fontSize: 10,
              fontWeight: 600,
              padding: "3px 10px",
              borderRadius: 100,
              border: "1px solid rgba(255,255,255,0.15)",
            }}>Police — ~15 000</span>
            <span style={{
              background: "#2D6A4F",
              color: "#fff",
              fontSize: 10,
              fontWeight: 600,
              padding: "3px 10px",
              borderRadius: 100,
              border: "1px solid rgba(255,255,255,0.15)",
            }}>Eaux & Forêts — ~3 000</span>
            <span style={{
              background: "#C1121F",
              color: "#fff",
              fontSize: 10,
              fontWeight: 600,
              padding: "3px 10px",
              borderRadius: 100,
              border: "1px solid rgba(255,255,255,0.15)",
            }}>Protection Civile — ~2 000</span>
          </div>
        </div>
      </div>

      {/* PARTIE DROITE - BLANCHE */}
      <div style={{
        flex: 1,
        background: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: 48,
      }}>
        <div style={{ width: "100%", maxWidth: 400 }}>

          {/* SIGNAL-CI - LIEN ROUGE EN HAUT À DROITE */}
          <div style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: 16,
          }}>
            <a
              href="/signal"
              style={{
                color: "#E63946",
                fontSize: 13,
                fontWeight: 700,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 14px",
                borderRadius: 8,
                background: "rgba(230,57,70,0.08)",
                border: "1px solid rgba(230,57,70,0.2)",
                transition: "0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(230,57,70,0.15)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(230,57,70,0.08)"
              }}
            >
              🛡️ SIGNAL-CI
            </a>
          </div>

          <h2 style={{ fontSize: 26, fontWeight: 700, color: "#212529", marginBottom: 8 }}>Connexion</h2>
          <p style={{ color: "#6C757D", fontSize: 14, marginBottom: 32 }}>
            Accès réservé au personnel accrédité.
          </p>

          {/* Accès rapide DEMO */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 11, color: "#6C757D", fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>
              ACCÈS RAPIDE DEMO
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button
                onClick={() => fillDemo("DRH-0001", "admin123")}
                style={{
                  background: "#1B4332",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  padding: "8px 14px",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                DRH Admin
              </button>
              <button
                onClick={() => fillDemo("GEN-2024-0247", "agent123")}
                style={{
                  background: "#003087",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  padding: "8px 14px",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Agent Terrain
              </button>
              <button
                onClick={() => fillDemo("DIR-0001", "dir123")}
                style={{
                  background: "#6C757D",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  padding: "8px 14px",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Directeur
              </button>
            </div>
          </div>

          {/* Formulaire */}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#212529", marginBottom: 6 }}>
                Matricule
              </label>
              <input
                type="text"
                value={matricule}
                onChange={(e) => setMatricule(e.target.value)}
                placeholder="ex : GEN-2024-0247"
                required
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  border: "1.5px solid #DEE2E6",
                  borderRadius: 8,
                  fontSize: 14,
                  fontFamily: "monospace",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div style={{ marginBottom: 24 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#212529", marginBottom: 6 }}>
                Mot de passe
              </label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  style={{
                    width: "100%",
                    padding: "12px 42px 12px 14px",
                    border: "1.5px solid #DEE2E6",
                    borderRadius: 8,
                    fontSize: 14,
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: "absolute",
                    right: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#6C757D",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "#FFF3F3",
                border: "1px solid #F8D7DA",
                borderRadius: 8,
                padding: "10px 14px",
                marginBottom: 16,
                color: "#C1121F",
                fontSize: 13,
              }}>
                <AlertCircle size={16} /> {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "13px",
                background: loading ? "#6C757D" : "#1B4332",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? "Vérification..." : "Se connecter"}
            </button>
          </form>

          {/* Sécurité - en bas à droite */}
          <div style={{ textAlign: "center", marginTop: 32, paddingTop: 24, borderTop: "1px solid #F0F0F0" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
              <Shield size={14} color="#1B4332" />
              <span style={{ fontSize: 12, color: "#6C757D" }}>Connexion sécurisée - Données simulées</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}