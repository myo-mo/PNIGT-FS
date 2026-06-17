import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useOtpStore } from "../../store/otpStore"
import { useAuthStore } from "../../store/authStore"

export default function OtpPage() {
  const [otpInput, setOtpInput] = useState("")

  const navigate = useNavigate()

  const code = useOtpStore((s) => s.code)
  const role = useOtpStore((s) => s.role)
  const clearOtp = useOtpStore((s) => s.clearOtp)

  const user = useAuthStore((s) => s.user)

  const handleValidate = () => {
    if (otpInput === code) {
      clearOtp()

      if (role === "AGENT") {
        navigate("/portail")
      } else {
        navigate("/dashboard")
      }
    } else {
      alert("Code OTP invalide")
    }
  }

  if (!user) {
    navigate("/")
    return null
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fa",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: 40,
          borderRadius: 16,
          width: 400,
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: 10,
          }}
        >
          Authentification 2FA
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: 30,
          }}
        >
          Entrez le code de vérification reçu.
        </p>

        <input
          type="text"
          value={otpInput}
          onChange={(e) => setOtpInput(e.target.value)}
          placeholder="123456"
          maxLength={6}
          style={{
            width: "100%",
            padding: 14,
            fontSize: 22,
            textAlign: "center",
            letterSpacing: 5,
            borderRadius: 10,
            border: "1px solid #ccc",
            boxSizing: "border-box",
          }}
        />

        <button
          onClick={handleValidate}
          style={{
            width: "100%",
            marginTop: 20,
            padding: 14,
            border: "none",
            borderRadius: 10,
            background: "#1B4332",
            color: "#fff",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Vérifier
        </button>
      </div>
    </div>
  )
}