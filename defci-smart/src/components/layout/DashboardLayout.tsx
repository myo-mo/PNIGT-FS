import Sidebar from "./Sidebar"

interface Props {
  children: React.ReactNode
}

export default function DashboardLayout({
  children,
}: Props) {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      <Sidebar />

      <main
        style={{
          flex: 1,
          background: "#f5f7fa",
          padding: 30,
        }}
      >
        {children}
      </main>
    </div>
  )
}