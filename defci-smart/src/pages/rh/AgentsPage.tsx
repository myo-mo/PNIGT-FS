import { useState } from "react"
import type { Agent } from "../../types"
import { Link } from "react-router-dom"
import DashboardLayout from "../../components/layout/DashboardLayout"
import { AGENTS } from "../../data/mock"
import { Eye, Edit, RefreshCw, FileText, Download, Search } from "lucide-react"

export default function AgentsPage() {
  const [search, setSearch] = useState("")
  const [corps, setCorps] = useState("TOUS")
  const [grade, setGrade] = useState("TOUS")
  const [statut, setStatut] = useState("TOUS")
  const [region, setRegion] = useState("TOUS")
  const [showModal, setShowModal] = useState(false)
  const [newAgent, setNewAgent] = useState<Partial<Agent>>({
    nom: "",
    prenoms: "",
    corps: "POL",
    grade: "Brigadier",
    unite: "",
    dateRecrutement: "",
    dateNaissance: "",
    statut: "ACTIF",
  })

  const handleCreateAgent = () => {
    if (!newAgent.nom || !newAgent.prenoms || !newAgent.unite) {
      alert("Veuillez remplir tous les champs obligatoires.")
      return
    }

    const year = new Date().getFullYear()
    const randomNum = Math.floor(1000 + Math.random() * 9000)
    const matricule = `${newAgent.corps}-${year}-${randomNum}`

      const agent = {
      id: Date.now().toString(),
      matricule,
      nom: newAgent.nom.toUpperCase(),
      prenoms: newAgent.prenoms,
      dateNaissance: newAgent.dateNaissance,
      corps: (newAgent.corps as Agent['corps']) || 'POL',
      grade: newAgent.grade,
      unite: newAgent.unite,
      statut: "ACTIF",
      dateRecrutement: newAgent.dateRecrutement || new Date().toISOString().split('T')[0],
      salaireNet: 250000,
      formationsSuivies: [],
      discipline: [],
    }

    console.log("✅ Nouvel agent créé :", agent)
    alert(`✅ Agent créé avec succès !\nMatricule : ${matricule}`)
    
    setShowModal(false)
    setNewAgent({
      nom: "",
      prenoms: "",
      corps: "POL",
      grade: "Brigadier",
      unite: "",
      dateRecrutement: "",
      dateNaissance: "",
      statut: "ACTIF",
    })
  }

  const total = AGENTS.length
  const actifs = AGENTS.filter(a => a.statut === "ACTIF").length
  const conges = AGENTS.filter(a => a.statut === "CONGE").length
  const suspendus = AGENTS.filter(a => a.statut === "SUSPENDU").length
  const retraites = AGENTS.filter(a => a.statut === "RETRAITE").length

  const agentsFiltres = AGENTS.filter((agent) => {
    const matchSearch =
      agent.nom.toLowerCase().includes(search.toLowerCase()) ||
      agent.prenoms.toLowerCase().includes(search.toLowerCase()) ||
      agent.matricule.toLowerCase().includes(search.toLowerCase()) ||
      agent.unite.toLowerCase().includes(search.toLowerCase())

    const matchCorps = corps === "TOUS" || agent.corps === corps
    const matchGrade = grade === "TOUS" || agent.grade === grade
    const matchStatut = statut === "TOUS" || agent.statut === statut
    const matchRegion = region === "TOUS" || agent.unite.includes(region)

    return matchSearch && matchCorps && matchGrade && matchStatut && matchRegion
  })

  const corpsColors: Record<string, string> = {
    FAC: "#1B4332",
    GEN: "#003087",
    POL: "#1A1A2E",
    EAF: "#2D6A4F",
    PRC: "#C1121F",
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

  const getCorpsBadge = (corps: string) => {
    const map: Record<string, string> = {
      FAC: "cb-faci",
      GEN: "cb-gend",
      POL: "cb-police",
      EAF: "cb-eaux",
      PRC: "cb-pc",
    }
    const labels: Record<string, string> = {
      FAC: "FACI",
      GEN: "Gend.",
      POL: "Police",
      EAF: "Eaux",
      PRC: "Prot.Civ.",
    }
    return <span className={map[corps] || ""}>{labels[corps] || corps}</span>
  }

  return (
    <DashboardLayout>
      <div className="pg-hdr">
        <div>
          <h1>Gestion des Agents</h1>
          <p>{total} agents · 5 corps · Filtres actifs : Tous</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-outline btn-sm">
            <FileText size={14} /> CSV
          </button>
          <button 
            className="btn btn-primary btn-sm"
            onClick={() => setShowModal(true)}
          >
            <Edit size={14} /> Nouvel Agent
          </button>
        </div>
      </div>

      <div className="sg" style={{ gridTemplateColumns: "repeat(5,1fr)" }}>
        <div className="sc">
          <div className="sl">Total</div>
          <div className="sv">{total}</div>
        </div>
        <div className="sc green">
          <div className="sl">Actifs</div>
          <div className="sv">{actifs}</div>
        </div>
        <div className="sc blue">
          <div className="sl">En congé</div>
          <div className="sv">{conges}</div>
        </div>
        <div className="sc red">
          <div className="sl">Suspendus</div>
          <div className="sv">{suspendus}</div>
        </div>
        <div className="sc purple">
          <div className="sl">Retraités</div>
          <div className="sv">{retraites}</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: 8, 
          padding: "11px 15px",
          flexWrap: "wrap",
          borderBottom: "1px solid var(--border)",
        }}>
          <select 
            value={corps} 
            onChange={(e) => setCorps(e.target.value)}
            style={{ padding: "6px 9px", border: "1px solid var(--border)", borderRadius: 6, fontSize: 11, outline: "none", fontFamily: "var(--font)", background: "var(--surface-2)" }}
          >
            <option value="TOUS">Tous les corps</option>
            <option value="FAC">FACI</option>
            <option value="GEN">Gendarmerie</option>
            <option value="POL">Police Nationale</option>
            <option value="EAF">Eaux et Forêts</option>
            <option value="PRC">Protection Civile</option>
          </select>

          <select 
            value={grade} 
            onChange={(e) => setGrade(e.target.value)}
            style={{ padding: "6px 9px", border: "1px solid var(--border)", borderRadius: 6, fontSize: 11, outline: "none", fontFamily: "var(--font)", background: "var(--surface-2)" }}
          >
            <option value="TOUS">Tous les grades</option>
            <option value="Capitaine">Capitaine</option>
            <option value="Inspecteur">Inspecteur</option>
            <option value="Lieutenant-Colonel">Lieutenant-Colonel</option>
            <option value="Agent technique">Agent technique</option>
            <option value="Sergent-Chef">Sergent-Chef</option>
          </select>

          <select 
            value={statut} 
            onChange={(e) => setStatut(e.target.value)}
            style={{ padding: "6px 9px", border: "1px solid var(--border)", borderRadius: 6, fontSize: 11, outline: "none", fontFamily: "var(--font)", background: "var(--surface-2)" }}
          >
            <option value="TOUS">Tous statuts</option>
            <option value="ACTIF">Actif</option>
            <option value="CONGE">Congé</option>
            <option value="SUSPENDU">Suspendu</option>
            <option value="RETRAITE">Retraité</option>
          </select>

          <select 
            value={region} 
            onChange={(e) => setRegion(e.target.value)}
            style={{ padding: "6px 9px", border: "1px solid var(--border)", borderRadius: 6, fontSize: 11, outline: "none", fontFamily: "var(--font)", background: "var(--surface-2)" }}
          >
            <option value="TOUS">Toutes régions</option>
            <option value="Abidjan">Abidjan</option>
            <option value="Yamoussoukro">Yamoussoukro</option>
            <option value="Bouake">Bouaké</option>
            <option value="Daloa">Daloa</option>
            <option value="San Pedro">San-Pédro</option>
          </select>

          <div style={{ flex: 1 }} />

          <button className="btn btn-outline btn-sm">
            <Download size={14} /> PDF
          </button>
        </div>

        <div style={{ padding: "10px 15px" }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: "var(--surface-2)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: "4px 12px",
          }}>
            <Search size={16} color="#ADB5BD" />
            <input
              type="text"
              placeholder="Rechercher par nom, prénom, matricule ou unité..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "8px 0",
                border: "none",
                background: "transparent",
                fontSize: 13,
                fontFamily: "var(--font)",
                outline: "none",
                color: "var(--text)",
              }}
            />
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th style={{ width: 30 }}><input type="checkbox" /></th>
              <th>Matricule</th>
              <th>Agent</th>
              <th>Corps</th>
              <th>Grade</th>
              <th>Unité</th>
              <th>Statut</th>
              <th>Recrutement</th>
              <th style={{ width: 120 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {agentsFiltres.length === 0 ? (
              <tr>
                <td colSpan={9} style={{ textAlign: "center", padding: 30, color: "#6C757D" }}>
                  Aucun agent trouvé
                </td>
              </tr>
            ) : (
              agentsFiltres.map((agent) => {
                const initials = `${agent.nom[0]}${agent.prenoms[0]}`.toUpperCase()
                const corpsColor = corpsColors[agent.corps] || "#6C757D"
                return (
                  <tr key={agent.id}>
                    <td><input type="checkbox" /></td>
                    <td className="mono" style={{ fontSize: 11 }}>{agent.matricule}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{
                          width: 27,
                          height: 27,
                          borderRadius: "50%",
                          background: corpsColor,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#fff",
                          fontSize: 9,
                          fontWeight: 800,
                        }}>
                          {initials}
                        </div>
                        <div>
                          <Link 
                            to={`/rh/agent/${agent.id}`}
                            style={{ fontWeight: 700, fontSize: 12, color: "var(--primary)", textDecoration: "none" }}
                          >
                            {agent.nom} {agent.prenoms}
                          </Link>
                          <div style={{ fontSize: 10, color: "var(--text-3)" }}>
                            {agent.nom.toLowerCase()}.{agent.prenoms.toLowerCase()}@{agent.corps.toLowerCase()}.ci
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>{getCorpsBadge(agent.corps)}</td>
                    <td style={{ fontWeight: 700, fontSize: 12 }}>{agent.grade}</td>
                    <td style={{ fontSize: 12 }}>{agent.unite}</td>
                    <td>{getStatutBadge(agent.statut)}</td>
                    <td className="mono" style={{ color: "var(--text-2)", fontSize: 11 }}>
                      {new Date(agent.dateRecrutement).toLocaleDateString('fr-FR')}
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 3 }}>
                        <Link to={`/rh/agent/${agent.id}`} className="btn btn-primary btn-xs">
                          <Eye size={12} />
                        </Link>
                        <button className="btn btn-outline btn-xs">
                          <Edit size={12} />
                        </button>
                        <button className="btn btn-outline btn-xs">
                          <RefreshCw size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>

        <div style={{ 
          padding: "9px 15px", 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "space-between",
          borderTop: "1px solid var(--border)",
        }}>
          <span style={{ fontSize: 11, color: "var(--text-2)" }}>
            1–{agentsFiltres.length} sur {total} agents
          </span>
          <div style={{ display: "flex", gap: 4 }}>
            <button className="btn btn-outline btn-xs">‹</button>
            <button className="btn btn-primary btn-xs">1</button>
            <button className="btn btn-outline btn-xs">2</button>
            <button className="btn btn-outline btn-xs">3</button>
            <button className="btn btn-outline btn-xs">›</button>
          </div>
        </div>
      </div>

      {/* Modale de création d'agent */}
      {showModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.5)",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 20,
        }}
        onClick={() => setShowModal(false)}
        >
          <div style={{
            background: "#fff",
            borderRadius: 16,
            maxWidth: 600,
            width: "100%",
            maxHeight: "80vh",
            overflow: "auto",
            padding: 32,
            boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
            position: "relative",
          }}
          onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowModal(false)}
              style={{
                position: "absolute",
                top: 12,
                right: 16,
                background: "none",
                border: "none",
                fontSize: 24,
                cursor: "pointer",
                color: "#6C757D",
              }}
            >
              ✕
            </button>

            <h2 style={{ fontSize: 20, fontWeight: 800, color: "#1B4332", marginBottom: 4 }}>
              <Edit size={20} style={{ display: "inline", marginRight: 8 }} />
              Nouvel Agent
            </h2>
            <p style={{ fontSize: 13, color: "#6C757D", marginBottom: 20 }}>
              Remplissez les informations pour créer un nouvel agent.
            </p>

            <div className="form-grid-2">
              <div className="form-group">
                <label>Nom *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="KONAN"
                  value={newAgent.nom}
                  onChange={(e) => setNewAgent({ ...newAgent, nom: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Prénom(s) *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Aimé Bertrand"
                  value={newAgent.prenoms}
                  onChange={(e) => setNewAgent({ ...newAgent, prenoms: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Corps *</label>
                <select
                  className="form-input"
                  value={newAgent.corps}
                  onChange={(e) => setNewAgent({ ...newAgent, corps: e.target.value as Agent['corps'] })}
                >
                  <option value="FAC">FACI</option>
                  <option value="GEN">Gendarmerie</option>
                  <option value="POL">Police Nationale</option>
                  <option value="EAF">Eaux et Forêts</option>
                  <option value="PRC">Protection Civile</option>
                </select>
              </div>

              <div className="form-group">
                <label>Grade *</label>
                <select
                  className="form-input"
                  value={newAgent.grade}
                  onChange={(e) => setNewAgent({ ...newAgent, grade: e.target.value })}
                >
                  <option value="Gardien de la Paix">Gardien de la Paix</option>
                  <option value="Brigadier">Brigadier</option>
                  <option value="Brigadier Chef">Brigadier Chef</option>
                  <option value="Adjudant">Adjudant</option>
                  <option value="Adjudant Chef">Adjudant Chef</option>
                  <option value="Lieutenant">Lieutenant</option>
                  <option value="Capitaine">Capitaine</option>
                  <option value="Commandant">Commandant</option>
                  <option value="Lieutenant-Colonel">Lieutenant-Colonel</option>
                  <option value="Colonel">Colonel</option>
                </select>
              </div>

              <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                <label>Unité d'affectation *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="District Abidjan"
                  value={newAgent.unite}
                  onChange={(e) => setNewAgent({ ...newAgent, unite: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Date de naissance</label>
                <input
                  type="date"
                  className="form-input"
                  value={newAgent.dateNaissance}
                  onChange={(e) => setNewAgent({ ...newAgent, dateNaissance: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Date de recrutement</label>
                <input
                  type="date"
                  className="form-input"
                  value={newAgent.dateRecrutement}
                  onChange={(e) => setNewAgent({ ...newAgent, dateRecrutement: e.target.value })}
                />
              </div>
            </div>

            <div style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 8,
              marginTop: 20,
              paddingTop: 16,
              borderTop: "1px solid #DEE2E6",
            }}>
              <button
                onClick={() => setShowModal(false)}
                className="btn btn-outline"
              >
                Annuler
              </button>
              <button
                onClick={handleCreateAgent}
                className="btn btn-primary"
              >
                <Edit size={14} /> Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}