import { useState } from "react"
import { useAuthStore } from "../../store/authStore"
import { Bell, Wifi, ChevronDown, LogOut } from "lucide-react"
import { useLocation } from "react-router-dom"
import { useNotificationStore } from "../../store/notificationStore"

export default function Topbar() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const location = useLocation()
  const [notifOpen, setNotifOpen] = useState(false)
  const notifications = useNotificationStore((s) => s.notifications)
const unreadCount = useNotificationStore((s) => s.unreadCount)
const markAsRead = useNotificationStore((s) => s.markAsRead)
const markAllAsRead = useNotificationStore((s) => s.markAllAsRead)

  const pageTitles: Record<string, string> = {
    "/dashboard": "Tableau de Bord",
    "/rh/agents": "Gestion des Agents",
    "/mutations": "Mutations",
    "/portail": "Portail Agent",
    "/signal": "SIGNAL-CI Public",
    "/signal/audit": "SIGNAL-CI Auditeur",
    "/promotions": "Promotions IA",
    "/retraites": "Retraites",
    "/kpi": "KPIs Ministère",
    "/ia": "Intelligence Artificielle",
    "/sig": "Carte SIG",
    "/audit": "Audit & Cybersécurité",
    "/admin": "Administration",
    "/settings": "Paramètres",
    "/portail/fiche": "Ma fiche",
    "/portail/demandes": "Mes demandes",
    "/portail/parcours": "Mon parcours",
    "/portail/formations": "Mes formations",
  }

  const handleLogout = () => {
    logout()
    window.location.href = "/"
  }

  return (
    <header style={{
      position: "fixed",
      top: 0,
      left: 260,
      right: 0,
      height: 62,
      background: "#FFFFFF",
      borderBottom: "1px solid #DEE2E6",
      display: "flex",
      alignItems: "center",
      padding: "0 24px",
      gap: 16,
      zIndex: 99,
      boxShadow: "0 1px 6px rgba(0,0,0,0.05)",
    }}>
      <div style={{ fontSize: 14, fontWeight: 800, color: "#1B4332" }}>
        DEFCI-SMART <span style={{ color: "#F4A261" }}>·</span>{" "}
        <span style={{ fontWeight: 500, color: "#6C757D" }}>
          {pageTitles[location.pathname] || "Tableau de Bord"}
        </span>
      </div>

      <div style={{ flex: 1 }} />

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {/* Notifications */}
        <button
  onClick={() => setNotifOpen(!notifOpen)}
  style={{
    width: 36,
    height: 36,
    borderRadius: 8,
    border: "1px solid #DEE2E6",
    background: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    position: "relative",
  }}
>
  <Bell size={16} color="#6C757D" />
  {unreadCount > 0 && (
    <span style={{
      position: "absolute",
      top: -2,
      right: -2,
      background: "#E63946",
      color: "#fff",
      fontSize: 9,
      fontWeight: 800,
      padding: "1px 6px",
      borderRadius: 10,
      minWidth: 18,
      textAlign: "center",
    }}>
      {unreadCount}
    </span>
  )}
</button>

        {/* Wifi status */}
        <button style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          border: "1px solid #DEE2E6",
          background: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}>
          <Wifi size={16} color="#52B788" />
        </button>

        {/* User profile */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "4px 12px 4px 6px",
          border: "1px solid #DEE2E6",
          borderRadius: 8,
          background: "#FFFFFF",
          cursor: "pointer",
        }}>
          <div style={{
            width: 28,
            height: 28,
            borderRadius: 6,
            background: "linear-gradient(135deg, #1B4332, #2D6A4F)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: 10,
            fontWeight: 800,
          }}>
            {user?.nom ? user.nom.substring(0, 2).toUpperCase() : "DR"}
          </div>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#212529" }}>
            {user?.nom || "Utilisateur"}
          </span>
          <span style={{ 
            fontSize: 10, 
            color: "#52B788", 
            fontWeight: 600,
            background: "#D8F3DC",
            padding: "2px 8px",
            borderRadius: 4,
          }}>
            ● En ligne
          </span>
          <ChevronDown size={12} color="#ADB5BD" />
        </div>

        {/* Logout button */}
        <button
          onClick={handleLogout}
          style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            border: "1px solid #DEE2E6",
            background: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "#6C757D",
          }}
        >
          <LogOut size={16} />
        </button>
      </div>

      {/* Notification dropdown */}
{notifOpen && (
  <div style={{
    position: "absolute",
    top: 68,
    right: 20,
    width: 340,
    maxHeight: 400,
    background: "#FFFFFF",
    borderRadius: 12,
    border: "1px solid #DEE2E6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
    overflow: "hidden",
    zIndex: 150,
  }}>
    <div style={{
      padding: "12px 16px",
      borderBottom: "1px solid #DEE2E6",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    }}>
      <h4 style={{ fontSize: 13, fontWeight: 800, margin: 0 }}>Notifications</h4>
      <div style={{ display: "flex", gap: 6 }}>
        {unreadCount > 0 && (
          <button
            onClick={() => markAllAsRead()}
            style={{
              background: "none",
              border: "none",
              fontSize: 11,
              color: "#1B4332",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Tout lire
          </button>
        )}
        <span style={{
          background: "#E63946",
          color: "#fff",
          fontSize: 9,
          fontWeight: 800,
          padding: "2px 8px",
          borderRadius: 10,
        }}>
          {unreadCount}
        </span>
      </div>
    </div>
    <div style={{ maxHeight: 300, overflowY: "auto" }}>
      {notifications.length === 0 ? (
        <div style={{ textAlign: "center", padding: 30, color: "#6C757D", fontSize: 13 }}>
          🔕 Aucune notification
        </div>
      ) : (
        notifications.slice(0, 10).map((notif) => (
          <div key={notif.id} style={{
            padding: "10px 16px",
            borderBottom: "1px solid #F0F0F0",
            cursor: "pointer",
            background: notif.read ? "transparent" : "rgba(244,162,97,0.04)",
            borderLeft: notif.read ? "none" : "3px solid #F4A261",
          }}
          onClick={() => markAsRead(notif.id)}
          >
            <div style={{ fontWeight: 700, fontSize: 12 }}>{notif.title}</div>
            <div style={{ fontSize: 11, color: "#6C757D" }}>{notif.message}</div>
            <div style={{ fontSize: 10, color: "#ADB5BD", marginTop: 4 }}>
              {new Date(notif.timestamp).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        ))
      )}
    </div>
  </div>
)}
    </header>
  )
}