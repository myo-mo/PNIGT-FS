import { Link } from "react-router-dom"
import { useAuthStore } from "../../store/authStore"

export default function Sidebar() {
  const user = useAuthStore((s) => s.user)

  return (
    <aside
      style={{
        width: 260,
        background: "#1B4332",
        color: "white",
        padding: 24,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h2
        style={{
          marginBottom: 30,
          fontSize: 24,
        }}
      >
        DEFCI-SMART
      </h2>

      <div
        style={{
          marginBottom: 30,
          padding: 12,
          background: "rgba(255,255,255,0.08)",
          borderRadius: 10,
        }}
      >
        <strong>{user?.nom}</strong>
        <br />
        <small>{user?.role}</small>
      </div>

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/rh">Gestion RH</Link>
        <Link to="/mutations">Mutations</Link>
        <Link to="/signalements">Signalements</Link>
      </nav>
    </aside>
  )
}