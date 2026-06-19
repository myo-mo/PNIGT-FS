import { Link, useLocation } from "react-router-dom"
import { useAuthStore } from "../../store/authStore"
import { 
  UserCircle, 
  Home, 
  FileText, 
  Calendar, 
  Award,
  LogOut,
  ChevronDown,
  Bell,
  Search
} from "lucide-react"
import { useState } from "react"
import logoCI from "../../assets/logo-ci.jpeg"

export default function AgentLayout({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const location = useLocation()
  const [notifOpen, setNotifOpen] = useState(false)

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + "/")
  }

  const linkStyle = (path: string) => ({
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 14px",
    borderRadius: "10px",
    color: isActive(path) ? "#fff" : "rgba(255,255,255,0.6)",
    background: isActive(path) ? "rgba(244,162,97,0.15)" : "transparent",
    borderLeft: isActive(path) ? "3px solid #F4A261" : "3px solid transparent",
    textDecoration: "none",
    fontSize: "13px",
    fontWeight: isActive(path) ? 600 : 500,
    transition: "all 0.15s",
    cursor: "pointer",
  })

  const handleLogout = () => {
    logout()
    window.location.href = "/"
  }

  const initials = user?.nom ? user.nom.substring(0, 2).toUpperCase() : "AG"

  const navItems = [
    { icon: Home, label: "Accueil", path: "/portail" },
    { icon: UserCircle, label: "Ma fiche", path: "/portail/fiche" },
    { icon: FileText, label: "Mes demandes", path: "/portail/demandes" },
    { icon: Calendar, label: "Mon parcours", path: "/portail/parcours" },
    { icon: Award, label: "Mes formations", path: "/portail/formations" },
  ]

  return (
    <div style={{ display: "flex", minHeight: "100vh", width: "100%" }}>
      {/* Sidebar Agent */}
      <aside style={{
        width: 260,
        minWidth: 260,
        background: "#1B4332",
        color: "white",
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        bottom: 0,
        zIndex: 100,
        overflowY: "auto",
        overflowX: "hidden",
      }}>
        {/* Brand - avec logo CI */}
        <div style={{ padding: "16px 18px 14px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            {/* Logo CI - sans fond, taille 42px */}
            <div style={{
              width: 42,
              height: 42,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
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
            <div>
              <strong style={{ display: "block", fontSize: 14, fontWeight: 800, letterSpacing: "0.3px", color: "#fff" }}>
                DEFCI-SMART
              </strong>
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 9 }}>
                Portail Agent
              </span>
            </div>
          </div>

          {/* Agent mini */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 10,
            padding: "8px 12px",
          }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #F4A261, #E76F51)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 11,
              fontWeight: 800,
              flexShrink: 0,
            }}>
              {initials}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <strong style={{ display: "block", fontSize: 11, fontWeight: 700 }}>
                {user?.nom || "Agent"}
              </strong>
              <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 10 }}>
                {user?.role || "Agent FDS"}
              </span>
            </div>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              background: "rgba(82,183,136,0.12)",
              border: "1px solid rgba(82,183,136,0.25)",
              borderRadius: 20,
              padding: "2px 8px",
              color: "#52B788",
              fontSize: 9,
              fontWeight: 700,
            }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#52B788" }} />
              En ligne
            </div>
          </div>
        </div>

        {/* Navigation Agent */}
        <nav style={{ flex: 1, padding: "10px 0", overflowY: "auto" }}>
          <div style={{
            padding: "3px 16px 6px",
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "1px",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.25)",
          }}>
            Mon espace
          </div>
          {navItems.map((item, i) => (
            <Link
              key={i}
              to={item.path}
              style={linkStyle(item.path)}
            >
              <item.icon size={16} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div style={{
          padding: "12px 16px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}>
          <button
            onClick={handleLogout}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: 8,
              border: "1px solid rgba(255,255,255,0.08)",
              background: "transparent",
              color: "rgba(255,255,255,0.4)",
              fontSize: 12,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              cursor: "pointer",
              transition: "0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(230,57,70,0.15)"
              e.currentTarget.style.color = "#F87171"
              e.currentTarget.style.borderColor = "rgba(230,57,70,0.3)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent"
              e.currentTarget.style.color = "rgba(255,255,255,0.4)"
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"
            }}
          >
            <LogOut size={14} />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Contenu principal */}
      <div style={{ 
        flex: 1,
        display: "flex", 
        flexDirection: "column",
        minHeight: "100vh",
        paddingLeft: 260,
      }}>
        {/* Topbar Agent */}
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
            Mon Portail <span style={{ color: "#F4A261" }}>·</span>{" "}
            <span style={{ fontWeight: 500, color: "#6C757D" }}>
              {location.pathname === "/portail" ? "Accueil" :
               location.pathname === "/portail/fiche" ? "Ma fiche" :
               location.pathname === "/portail/demandes" ? "Mes demandes" :
               location.pathname === "/portail/parcours" ? "Mon parcours" :
               location.pathname === "/portail/formations" ? "Mes formations" :
               "Portail Agent"}
            </span>
          </div>

          <div style={{ flex: 1 }} />

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "#F4F6F9",
            border: "1px solid #DEE2E6",
            borderRadius: 8,
            padding: "6px 14px",
            width: 200,
          }}>
            <Search size={14} color="#ADB5BD" />
            <input
              type="text"
              placeholder="Rechercher..."
              style={{
                border: "none",
                background: "transparent",
                fontSize: 12,
                fontFamily: "inherit",
                outline: "none",
                width: "100%",
                color: "#212529",
              }}
            />
          </div>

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
            <span style={{
              position: "absolute",
              top: 4,
              right: 4,
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#E63946",
              border: "2px solid #fff",
            }} />
          </button>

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
              {initials}
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#212529" }}>
              {user?.nom || "Agent"}
            </span>
            <ChevronDown size={12} color="#ADB5BD" />
          </div>
        </header>

        <main style={{ 
          flex: 1,
          background: "#F4F6F9",
          padding: "24px 28px",
          marginTop: 62,
        }}>
          {children}
        </main>
      </div>
    </div>
  )
}