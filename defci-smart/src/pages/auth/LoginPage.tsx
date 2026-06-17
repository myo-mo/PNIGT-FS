import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuthStore } from "../../store/authStore"
import { LOGINS } from "../../data/mock"
import { Shield, Eye, EyeOff, AlertCircle } from "lucide-react"
import { generateOtp } from "../../utils/otp"
import { useOtpStore } from "../../store/otpStore"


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

    setOtp(
      otp,
      entry.user.role
    )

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
      <div style={{
        flex: 1, background: "#1B4332",
        display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center",
        padding: 48, position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -80, left: -80,
          width: 300, height: 300, borderRadius: "50%",
          background: "rgba(255,255,255,0.04)",
        }} />
        <div style={{
          position: "absolute", bottom: -60, right: -60,
          width: 250, height: 250, borderRadius: "50%",
          background: "rgba(244,162,97,0.1)",
        }} />
        <div style={{ position: "relative", textAlign: "center", maxWidth: 360 }}>
          <div style={{
            width: 80, height: 80, background: "#F4A261",
            borderRadius: 20, display: "flex", alignItems: "center",
            justifyContent: "center", margin: "0 auto 24px",
            fontSize: 36, boxShadow: "0 8px 32px rgba(244,162,97,0.3)",
          }}>
            🛡️
          </div>
          <div style={{ color: "#F4A261", fontSize: 11, fontWeight: 700, letterSpacing: 3, marginBottom: 8 }}>
            REPUBLIQUE DE COTE D'IVOIRE
          </div>
          <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 700, lineHeight: 1.3, margin: "0 0 12px" }}>
            DEFCI-SMART
          </h1>
          <p style={{ color: "#D8F3DC", fontSize: 15, lineHeight: 1.6, margin: "0 0 32px" }}>
            Defense et Securite Numerique Intelligente de Cote d'Ivoire
          </p>
          <p style={{ color: "rgba(216,243,220,0.6)", fontSize: 13, fontStyle: "italic" }}>
            "Un matricule. Un dossier. Une tracabilite totale."
          </p>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 40, flexWrap: "wrap" }}>
            {[
              { label: "FACI", color: "#1B4332" },
              { label: "Gendarmerie", color: "#003087" },
              { label: "Police", color: "#374151" },
              { label: "Eaux & Forets", color: "#2D6A4F" },
              { label: "Prot. Civile", color: "#C1121F" },
            ].map((c) => (
              <span key={c.label} style={{
                background: c.color, color: "#fff", fontSize: 11, fontWeight: 600,
                padding: "4px 12px", borderRadius: 100,
                border: "1px solid rgba(255,255,255,0.25)",
              }}>{c.label}</span>
            ))}
          </div>
        </div>
      </div>

      <div style={{
        flex: 1, background: "#fff",
        display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center", padding: 48,
      }}>
        <div style={{ width: "100%", maxWidth: 400 }}>
          <h2 style={{ fontSize: 26, fontWeight: 700, color: "#212529", marginBottom: 8 }}>Connexion</h2>
          <p style={{ color: "#6C757D", fontSize: 14, marginBottom: 32 }}>
            Acces reserve au personnel accredite.
          </p>

          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 11, color: "#6C757D", fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>
              ACCES RAPIDE DEMO
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[
                { label: "DRH Admin", mat: "DRH-0001", pass: "admin123", color: "#1B4332" },
                { label: "Agent Terrain", mat: "GEN-2024-0247", pass: "agent123", color: "#003087" },
                { label: "Directeur", mat: "DIR-0001", pass: "dir123", color: "#6C757D" },
              ].map((d) => (
                <button key={d.label} onClick={() => fillDemo(d.mat, d.pass)} style={{
                  background: d.color, color: "#fff", border: "none",
                  borderRadius: 8, padding: "8px 14px", fontSize: 12,
                  fontWeight: 600, cursor: "pointer",
                }}>{d.label}</button>
              ))}
            </div>
          </div>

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
                  width: "100%", padding: "12px 14px",
                  border: "1.5px solid #DEE2E6", borderRadius: 8,
                  fontSize: 14, fontFamily: "monospace",
                  outline: "none", boxSizing: "border-box",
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
                    width: "100%", padding: "12px 42px 12px 14px",
                    border: "1.5px solid #DEE2E6", borderRadius: 8,
                    fontSize: 14, outline: "none", boxSizing: "border-box",
                  }}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{
                  position: "absolute", right: 12, top: "50%",
                  transform: "translateY(-50%)", background: "none",
                  border: "none", cursor: "pointer", color: "#6C757D",
                  display: "flex", alignItems: "center",
                }}>
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div style={{
                display: "flex", alignItems: "center", gap: 8,
                background: "#FFF3F3", border: "1px solid #F8D7DA",
                borderRadius: 8, padding: "10px 14px", marginBottom: 16,
                color: "#C1121F", fontSize: 13,
              }}>
                <AlertCircle size={16} />{error}
              </div>
            )}

            <button type="submit" disabled={loading} style={{
              width: "100%", padding: "13px",
              background: loading ? "#6C757D" : "#1B4332",
              color: "#fff", border: "none", borderRadius: 8,
              fontSize: 15, fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
            }}>
              {loading ? "Verification..." : "Se connecter"}
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: 28 }}>
            <a href="/signal" style={{ color: "#6C757D", fontSize: 13, textDecoration: "none" }}>
              Signaler un incident sans connexion →
            </a>
          </div>

          <div style={{ textAlign: "center", marginTop: 32, paddingTop: 24, borderTop: "1px solid #F0F0F0" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
              <Shield size={14} color="#1B4332" />
              <span style={{ fontSize: 12, color: "#6C757D" }}>Connexion securisee - Donnees simulees</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
