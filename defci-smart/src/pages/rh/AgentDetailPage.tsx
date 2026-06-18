import { useState } from "react"
import { useParams, Link } from "react-router-dom"
import DashboardLayout from "../../components/layout/DashboardLayout"
import { AGENTS } from "../../data/mock"
import { 
  Eye, 
  Edit, 
  ArrowRightLeft, 
  Medal, 
  Printer,
  FileText,
  Download,
  Upload,
  CheckCircle
} from "lucide-react"

export default function AgentDetailPage() {
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState("info")

  const agent = AGENTS.find((a) => a.id === id)

  if (!agent) {
    return (
      <DashboardLayout>
        <div style={{ textAlign: "center", padding: 60 }}>
          <h2 style={{ color: "#6C757D" }}>Agent introuvable</h2>
          <Link to="/rh/agents" className="btn btn-primary" style={{ marginTop: 16 }}>
            ← Retour à la liste
          </Link>
        </div>
      </DashboardLayout>
    )
  }

  const corpsColors: Record<string, string> = {
    FAC: "#1B4332",
    GEN: "#003087",
    POL: "#1A1A2E",
    EAF: "#2D6A4F",
    PRC: "#C1121F",
  }

  const corpsLabels: Record<string, string> = {
    FAC: "FACI",
    GEN: "Gendarmerie Nationale",
    POL: "Police Nationale",
    EAF: "Eaux et Forêts",
    PRC: "Protection Civile",
  }

  const getStatutBadge = (statut: string) => {
    switch(statut) {
      case "ACTIF": return <span className="badge badge-active">● Actif</span>
      case "CONGE": return <span className="badge badge-blue">Congé</span>
      case "SUSPENDU": return <span className="badge badge-danger">Suspendu</span>
      case "RETRAITE": return <span className="badge badge-gray">Retraité</span>
      default: return <span className="badge badge-gray">{statut}</span>
    }
  }

  const initials = `${agent.nom[0]}${agent.prenoms[0]}`.toUpperCase()
  const corpsColor = corpsColors[agent.corps] || "#6C757D"

  // Données mockées pour la carrière
  const carriere = [
    { date: "12 Mars 2008", title: "Gardien de la Paix", ref: "Décision N° 2008/0312", current: false },
    { date: "15 Janvier 2012", title: "Brigadier", ref: "Décision N° 2012/0045 · Notation A", current: false },
    { date: "10 Juin 2016", title: "Brigadier Chef", ref: "Décision N° 2016/0198", current: false },
    { date: "05 Septembre 2022", title: "Adjudant", ref: "Décision N° 2022/0542", current: true },
  ]

  const affectations = [
    { period: "Mars 2008 – Déc. 2012", title: "Commissariat d'Abobo", desc: "Agent de patrouille · 4 ans 9 mois", current: false },
    { period: "Jan. 2013 – Août 2018", title: "Police Judiciaire Abidjan", desc: "Enquêteur criminel · 5 ans 7 mois", current: false },
    { period: "Sept. 2018 – Présent", title: "District d'Abidjan", desc: "Chef de Section Sécurité", current: true },
  ]

  const formations = [
    { name: "Diplôme École Nationale de Police", school: "ENP Abidjan", duration: "2 ans", date: "2006–2008", result: "Major promo" },
    { name: "Anti-terrorisme N2", school: "GSPM Abidjan", duration: "3 mois", date: "2015", result: "Certifié" },
    { name: "Commandement Supérieur", school: "ISN Yamoussoukro", duration: "6 semaines", date: "2020", result: "Certifié" },
    { name: "Cybersécurité Opérationnelle", school: "ENP Abidjan", duration: "2 semaines", date: "2023", result: "Certifié" },
  ]

  const documents = [
    { name: "Diplôme ENP Abidjan", type: "Diplôme", size: "2.4 Mo", date: "12/03/2008" },
    { name: "Décision Promotion Adjudant", type: "Décision", size: "0.8 Mo", date: "05/09/2022" },
  ]

  const tabs = [
    { id: "info", label: "Informations" },
    { id: "carriere", label: "Carrière" },
    { id: "formations", label: "Formations" },
    { id: "discipline", label: "Discipline" },
    { id: "documents", label: "Documents" },
  ]

  return (
    <DashboardLayout>
      {/* Breadcrumb */}
      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        gap: 5, 
        fontSize: 11, 
        color: "var(--text-3)", 
        marginBottom: 10 
      }}>
        <Link to="/rh/agents" style={{ color: "inherit", cursor: "pointer" }}>Agents</Link>
        <span>›</span>
        <span style={{ color: "var(--text)", fontWeight: 600 }}>Fiche Agent</span>
      </div>

      {/* Hero avec photo */}
      <div className="hero-agent">
        {/* Photo / Avatar */}
        <div style={{
          width: 68,
          height: 68,
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${corpsColor}, ${corpsColor}dd)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 28,
          fontWeight: 800,
          color: "#fff",
          flexShrink: 0,
          border: "3px solid rgba(255,255,255,.15)",
          position: "relative",
          zIndex: 1,
        }}>
          {initials}
        </div>

        <div className="hero-info">
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <h2>{agent.nom} {agent.prenoms}</h2>
            {getStatutBadge(agent.statut)}
            <span style={{
              background: "rgba(255,255,255,.12)",
              color: "rgba(255,255,255,.8)",
              padding: "3px 10px",
              borderRadius: 6,
              fontSize: 11,
              fontWeight: 800,
            }}>
              {agent.grade}
            </span>
            <span style={{
              background: "rgba(255,255,255,.12)",
              color: "rgba(255,255,255,.8)",
              padding: "3px 10px",
              borderRadius: 6,
              fontSize: 11,
              fontWeight: 800,
            }}>
              {corpsLabels[agent.corps] || agent.corps}
            </span>
          </div>
          <div className="hero-meta">
            <div className="hero-meta-item">
              <span>🪪</span> <strong>{agent.matricule}</strong>
            </div>
            <div className="hero-meta-item">
              <span>🏢</span> <strong>{agent.unite}</strong>
            </div>
            <div className="hero-meta-item">
              <span>📅</span> <strong>{new Date().getFullYear() - new Date(agent.dateRecrutement).getFullYear()} ans de service</strong>
            </div>
            <div className="hero-meta-item">
              <span>🛡️</span> <strong>Chef de Section Sécurité</strong>
            </div>
          </div>
        </div>
      </div>

<div className="hero-actions">
  {/* Bouton Mutation - ORANGE */}
  <button 
    style={{ 
      background: "#F4A261", 
      border: "none",
      color: "#fff",
      padding: "8px 16px",
      borderRadius: "8px",
      fontSize: "12px",
      fontWeight: 700,
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      transition: "0.15s",
      fontFamily: "var(--font)",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = "#E76F51"
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = "#F4A261"
    }}
  >
    <ArrowRightLeft size={14} /> Mutation
  </button>
  
  {/* Bouton Promouvoir - VIOLET */}
  <button 
    style={{ 
      background: "#8B5CF6", 
      border: "none",
      color: "#fff",
      padding: "8px 16px",
      borderRadius: "8px",
      fontSize: "12px",
      fontWeight: 700,
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      transition: "0.15s",
      fontFamily: "var(--font)",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = "#7C3AED"
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = "#8B5CF6"
    }}
  >
    <Medal size={14} /> Promouvoir
  </button>
  
  {/* Bouton PDF - BLEU */}
  <button 
    style={{ 
      background: "#3B82F6", 
      border: "none",
      color: "#fff",
      padding: "8px 16px",
      borderRadius: "8px",
      fontSize: "12px",
      fontWeight: 700,
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      transition: "0.15s",
      fontFamily: "var(--font)",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = "#2563EB"
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = "#3B82F6"
    }}
    onClick={() => window.print()}
  >
    <Printer size={14} /> PDF
  </button>
</div>

      {/* Onglets */}
      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ====== ONGLET INFORMATIONS ====== */}
      <div className="tab-content" style={{ display: activeTab === "info" ? "block" : "none" }}>
        <div className="grid-2">
          <div className="card">
            <div className="ch"><h3>Informations personnelles</h3></div>
            <div className="cb">
              <div className="info-grid">
                <div className="info-item">
                  <div className="info-label">Nom</div>
                  <div className="info-value">{agent.nom}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Prénom(s)</div>
                  <div className="info-value">{agent.prenoms}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Matricule</div>
                  <div className="info-value mono">{agent.matricule}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Date naissance</div>
                  <div className="info-value">{new Date(agent.dateNaissance).toLocaleDateString('fr-FR')}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Lieu naissance</div>
                  <div className="info-value">Abidjan – Abobo</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Nationalité</div>
                  <div className="info-value">Ivoirienne</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Téléphone</div>
                  <div className="info-value">+225 07 58 24 10</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Email</div>
                  <div className="info-value" style={{ fontSize: 11 }}>
                    {agent.nom.toLowerCase()}.{agent.prenoms.toLowerCase()}@{agent.corps.toLowerCase()}.ci
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-label">Situation familiale</div>
                  <div className="info-value">Marié · 3 enfants</div>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="ch"><h3>Données RH</h3></div>
            <div className="cb">
              <div className="info-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
                <div className="info-item">
                  <div className="info-label">Corps</div>
                  <div className="info-value">{corpsLabels[agent.corps] || agent.corps}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Grade</div>
                  <div className="info-value">{agent.grade}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Unité actuelle</div>
                  <div className="info-value">{agent.unite}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Fonction</div>
                  <div className="info-value">Chef de Section</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Date recrutement</div>
                  <div className="info-value">{new Date(agent.dateRecrutement).toLocaleDateString('fr-FR')}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Ancienneté</div>
                  <div className="info-value mono">{new Date().getFullYear() - new Date(agent.dateRecrutement).getFullYear()} ans</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Groupe sanguin</div>
                  <div className="info-value">O+</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Aptitude</div>
                  <div className="info-value" style={{ color: "var(--success)" }}>✓ Apte</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ====== ONGLET CARRIÈRE ====== */}
      <div className="tab-content" style={{ display: activeTab === "carriere" ? "block" : "none" }}>
        <div className="grid-2">
          <div className="card">
            <div className="ch"><h3>Historique des Grades</h3></div>
            <div className="cb">
              <div className="timeline">
                {carriere.map((item, i) => (
                  <div key={i} className="timeline-item">
                    <div className={`timeline-dot ${item.current ? 'green' : 'gray'}`} />
                    <div className="timeline-date">{item.date}</div>
                    <div className="timeline-title">{item.title}</div>
                    <div className="timeline-sub">{item.ref}</div>
                    {item.current && <div className="timeline-current">✦ Grade actuel · Promouvable Adjudant Chef</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="ch"><h3>Historique des Affectations</h3></div>
            <div className="cb">
              <div className="timeline">
                {affectations.map((item, i) => (
                  <div key={i} className="timeline-item">
                    <div className={`timeline-dot ${item.current ? 'green' : 'gray'}`} />
                    <div className="timeline-date">{item.period}</div>
                    <div className="timeline-title">{item.title}</div>
                    <div className="timeline-sub">{item.desc}</div>
                    {item.current && <div className="timeline-current">✦ Affectation actuelle</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ====== ONGLET FORMATIONS ====== */}
      <div className="tab-content" style={{ display: activeTab === "formations" ? "block" : "none" }}>
        <div className="card">
          <div className="ch">
            <h3>Formations &amp; Certifications</h3>
            <button className="btn btn-primary btn-sm"><Edit size={14} /> Ajouter</button>
          </div>
          <div className="cb" style={{ padding: 0 }}>
            <table>
              <thead>
                <tr>
                  <th>Formation</th>
                  <th>École</th>
                  <th>Durée</th>
                  <th>Date</th>
                  <th>Résultat</th>
                </tr>
              </thead>
              <tbody>
                {formations.map((f, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 700 }}>{f.name}</td>
                    <td>{f.school}</td>
                    <td>{f.duration}</td>
                    <td className="mono">{f.date}</td>
                    <td><span className="badge badge-active">{f.result}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ====== ONGLET DISCIPLINE ====== */}
      <div className="tab-content" style={{ display: activeTab === "discipline" ? "block" : "none" }}>
        <div className="card">
          <div className="cb" style={{ textAlign: "center", padding: 40 }}>
            <CheckCircle size={38} style={{ color: "var(--success)", marginBottom: 10 }} />
            <div style={{ fontWeight: 800, color: "var(--primary)" }}>Aucune sanction disciplinaire</div>
            <div style={{ fontSize: 12, color: "var(--text-2)", marginTop: 4 }}>
              Dossier vierge sur {new Date().getFullYear() - new Date(agent.dateRecrutement).getFullYear()} ans de service
            </div>
          </div>
        </div>
      </div>

      {/* ====== ONGLET DOCUMENTS ====== */}
      <div className="tab-content" style={{ display: activeTab === "documents" ? "block" : "none" }}>
        <div className="card">
          <div className="ch">
            <h3>Documents Officiels</h3>
            <button className="btn btn-primary btn-sm"><Upload size={14} /> Importer</button>
          </div>
          <div className="cb" style={{ padding: 0 }}>
            <table>
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Type</th>
                  <th>Taille</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 700 }}>
                      <FileText size={14} style={{ color: "var(--danger)", marginRight: 6 }} />
                      {doc.name}
                    </td>
                    <td><span className="badge badge-blue">{doc.type}</span></td>
                    <td className="mono">{doc.size}</td>
                    <td className="mono">{doc.date}</td>
                    <td>
                      <div style={{ display: "flex", gap: 4 }}>
                        <button className="btn btn-outline btn-xs"><Eye size={12} /></button>
                        <button className="btn btn-outline btn-xs"><Download size={12} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}