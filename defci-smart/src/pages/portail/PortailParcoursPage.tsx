import AgentLayout from "../../components/layout/AgentLayout"

export default function PortailParcoursPage() {
  // const user = useAuthStore((s) => s.user)

  // Parcours mocké
  const parcours = [
    { date: "12 Mars 2008", title: "Gardien de la Paix", desc: "Première affectation", corps: "Police" },
    { date: "15 Janvier 2012", title: "Brigadier", desc: "Promotion", corps: "Police" },
    { date: "10 Juin 2016", title: "Brigadier Chef", desc: "Promotion", corps: "Police" },
    { date: "05 Septembre 2022", title: "Adjudant", desc: "Promotion actuelle", corps: "Police", current: true },
  ]

  return (
    <AgentLayout>
      <div className="pg-hdr">
        <div>
          <h1>Mon parcours de carrière</h1>
          <p>Historique complet de vos évolutions professionnelles</p>
        </div>
      </div>

      <div className="card">
        <div className="cb">
          <div className="timeline">
            {parcours.map((item, i) => (
              <div key={i} className="timeline-item">
                <div className={`timeline-dot ${item.current ? 'green' : 'gray'}`} />
                <div className="timeline-date">{item.date}</div>
                <div className="timeline-title">{item.title}</div>
                <div className="timeline-sub">{item.desc} · {item.corps}</div>
                {item.current && (
                  <div className="timeline-current">✦ Grade actuel</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AgentLayout>
  )
}