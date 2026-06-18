interface StatCardProps {
  title: string
  value: number
  color?: string
}

export default function StatCard({
  title,
  value,
  color = "#1B4332",
}: StatCardProps) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 20,
        padding: 24,
        boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
        border: "1px solid #f0f0f0",
        transition: "0.3s",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: 5,
          background: color,
        }}
      />

      <div
        style={{
          color: "#666",
          fontSize: 14,
          fontWeight: 500,
          marginBottom: 12,
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontSize: 38,
          fontWeight: 800,
          color,
        }}
      >
        {value}
      </div>

      <div
        style={{
          marginTop: 10,
          fontSize: 12,
          color: "#999",
        }}
      >
        Données actualisées
      </div>
    </div>
  )
}