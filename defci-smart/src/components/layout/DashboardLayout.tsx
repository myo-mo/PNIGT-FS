import type { ReactNode } from "react"
import Sidebar from "./Sidebar"
import Topbar from "./Topbar"

interface Props {
  children: ReactNode
}

export default function DashboardLayout({ children }: Props) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", width: "100%" }}>
      <Sidebar />
      <div style={{ 
        flex: 1,
        display: "flex", 
        flexDirection: "column",
        minHeight: "100vh",
        paddingLeft: 260, // ← SOLUTION : padding au lieu de margin
      }}>
        <Topbar />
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