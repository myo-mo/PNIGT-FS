import { Link, useLocation } from "react-router-dom"
import { useAuthStore } from "../../store/authStore"
import { 
  Home, 
  Users, 
  ArrowRightLeft, 
  UserCircle, 
  Award,
  Hourglass,
  BarChart3,
  Brain,
  MapPin,
  ShieldCheck,
  Settings,
  LogOut,
  Bell,
  Menu,
  X
} from "lucide-react"
import { useState } from "react"
import logoCI from "../../assets/logo-ci.jpeg"

export default function Sidebar() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const isAgent = user?.role === "AGENT"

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

  const sectionTitle = {
    padding: "12px 14px 6px",
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "1px",
    textTransform: "uppercase" as const,
    color: "rgba(255,255,255,0.25)",
  }

  const navItems = [
    {
      section: "Tableau de bord",
      items: [
        { icon: Home, label: "Accueil", path: "/dashboard" },
      ]
    },
    {
      section: "RH & Carrières",
      items: isAgent ? [] : [
        { icon: Users, label: "Agents", path: "/rh/agents", badge: "+12", badgeColor: "orange" },
        { icon: ArrowRightLeft, label: "Mutations", path: "/mutations", badge: "7", badgeColor: "red" },
        { icon: UserCircle, label: "Fiche Agent", path: "/rh/agent/1" },
        { icon: Award, label: "Promotions IA", path: "/promotions" },
        { icon: Hourglass, label: "Retraites", path: "/retraites" },
      ]
    },
    {
      section: "Mon Espace",
      items: isAgent ? [
        { icon: UserCircle, label: "Mon portail", path: "/portail" },
      ] : []
    },
    {
      section: "SIGNAL-CI",
      items: isAgent 
        ? [] 
        : [
            { icon: Bell, label: "Dashboard auditeur", path: "/signal/audit", badge: "14", badgeColor: "red" },
          ]
    },
    {
      section: "Reporting & IA",
      items: isAgent ? [] : [
        { icon: BarChart3, label: "KPIs Ministère", path: "/kpi" },
        { icon: Brain, label: "Intelligence Artificielle", path: "/ia" },
        { icon: MapPin, label: "Carte SIG Nationale", path: "/sig" },
      ]
    },
    {
      section: "Système",
      items: isAgent ? [] : [
        { icon: ShieldCheck, label: "Audit & Cyber", path: "/audit" },
        { icon: Settings, label: "Administration", path: "/admin" },
      ]
    }
  ]

  const handleLogout = () => {
    logout()
    window.location.href = "/"
  }

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        style={{
          position: "fixed",
          top: 12,
          left: 12,
          zIndex: 200,
          background: "#1B4332",
          border: "none",
          color: "#fff",
          padding: 8,
          borderRadius: 8,
          display: "none",
          cursor: "pointer",
        }}
        className="sidebar-toggle"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay mobile */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            zIndex: 150,
            display: "none",
          }}
          className="sidebar-overlay"
        />
      )}

      <aside
        style={{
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
        }}
      >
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
                Gouvernance Numérique FDS-CI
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
              {user?.nom ? user.nom.substring(0, 2).toUpperCase() : "DR"}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <strong style={{ display: "block", fontSize: 11, fontWeight: 700 }}>
                {user?.nom || "Utilisateur"}
              </strong>
              <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 10 }}>
                {user?.role || "DRH"}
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

        {/* Navigation */}
        <nav style={{ flex: 1, padding: "6px 0", overflowY: "auto" }}>
          {navItems.map((section, idx) => {
            if (section.items.length === 0) return null
            
            return (
              <div key={idx}>
                <div style={sectionTitle}>
                  {section.section}
                </div>
                {section.items.map((item, i) => (
                  <Link
                    key={i}
                    to={item.path}
                    style={linkStyle(item.path)}
                    onClick={() => setMobileOpen(false)}
                  >
                    <item.icon size={16} />
                    <span style={{ flex: 1 }}>{item.label}</span>
                    {item.badge && (
                      <span style={{
                        padding: "1px 8px",
                        borderRadius: 10,
                        fontSize: 9,
                        fontWeight: 800,
                        background: item.badgeColor === "red" ? "#E63946" : "#F4A261",
                        color: "#fff",
                      }}>
                        {item.badge}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            )
          })}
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
            Déconnexion sécurisée
          </button>
        </div>
      </aside>

      {/* Styles pour le responsive */}
      <style>{`
        @media (max-width: 768px) {
          .sidebar {
            transform: translateX(-100%);
          }
          .sidebar.open {
            transform: translateX(0);
          }
          .sidebar-toggle {
            display: flex !important;
          }
          .sidebar-overlay {
            display: block !important;
          }
        }
        @media (min-width: 769px) {
          .sidebar {
            transform: translateX(0) !important;
          }
        }
      `}</style>
    </>
  )
}