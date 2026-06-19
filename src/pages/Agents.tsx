import PageHeader from "../components/ui/PageHeader";
import SearchInput from "../components/ui/SearchInput";
import StatCard from "../components/ui/StatCard";
import { useUsers, useAgentsStats, useToggleUserStatus, useCreateUser } from "../hooks/useUsers";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Users,
  Briefcase,
  CheckCircle2,
  TrendingUp,
  X
} from "lucide-react";

// Modal de création d'un Agent
function AgentModal({
  onClose,
  onSubmit,
  loading,
}: {
  onClose: () => void;
  onSubmit: (data: any) => void;
  loading?: boolean;
}) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    role: "AGENT"
  });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const inputStyle = {
    width: "100%",
    padding: "11px 14px",
    borderRadius: "10px",
    border: "1px solid #E5E7EB",
    fontSize: "14px",
    boxSizing: "border-box" as const,
    marginBottom: "14px",
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <div style={{ background: "#FFF", borderRadius: "24px", padding: "32px", width: "480px", maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,.15)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <h2 style={{ margin: 0, fontSize: "20px" }}>Nouvel Agent</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={22} color="#6B7280" /></button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
          <div>
            <label style={{ display: "block", fontWeight: 600, marginBottom: "4px", color: "#374151" }}>Prénom *</label>
            <input value={form.firstName} onChange={set("firstName")} placeholder="Ex: Jean" style={inputStyle} />
          </div>
          <div>
            <label style={{ display: "block", fontWeight: 600, marginBottom: "4px", color: "#374151" }}>Nom *</label>
            <input value={form.lastName} onChange={set("lastName")} placeholder="Ex: Dupont" style={inputStyle} />
          </div>
        </div>

        <label style={{ display: "block", fontWeight: 600, marginBottom: "4px", color: "#374151" }}>Email *</label>
        <input type="email" value={form.email} onChange={set("email")} placeholder="jean.dupont@mairie.fr" style={inputStyle} />

        <label style={{ display: "block", fontWeight: 600, marginBottom: "4px", color: "#374151" }}>Téléphone</label>
        <input type="tel" value={form.phone} onChange={set("phone")} placeholder="+221..." style={inputStyle} />

        <label style={{ display: "block", fontWeight: 600, marginBottom: "4px", color: "#374151" }}>Mot de passe *</label>
        <input type="password" value={form.password} onChange={set("password")} placeholder="••••••••" style={inputStyle} />

        <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "16px" }}>
          <button onClick={onClose} style={{ padding: "10px 20px", borderRadius: "10px", border: "1px solid #E5E7EB", background: "#FFF", cursor: "pointer", fontWeight: 600 }}>Annuler</button>
          <button
            onClick={() => onSubmit(form)}
            disabled={!form.firstName || !form.lastName || !form.email || !form.password || loading}
            style={{ padding: "10px 20px", borderRadius: "10px", border: "none", background: "#F97316", color: "#FFF", cursor: "pointer", fontWeight: 600 }}
          >
            {loading ? "Création..." : "Créer l'agent"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Agents() {
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const { data: agents, isLoading } = useUsers({ role: "AGENT", search });
  const { data: stats, isLoading: isStatsLoading } = useAgentsStats();
  const { mutate: toggleStatus } = useToggleUserStatus();
  const { mutate: createAgent, isPending: isCreating } = useCreateUser();
  const navigate = useNavigate();

  const handleCreate = (data: any) => {
    createAgent(data, {
      onSuccess: () => setShowCreate(false),
      onError: (err: any) => {
        alert(err.response?.data?.message || "Erreur lors de la création");
      }
    });
  };

  return (
    <div>
      <PageHeader
        title="Gestion des agents"
        subtitle="Administration des agents municipaux"
      />

      {showCreate && (
        <AgentModal
          onClose={() => setShowCreate(false)}
          onSubmit={handleCreate}
          loading={isCreating}
        />
      )}

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "20px",
        }}
      >
        <button
          onClick={() => setShowCreate(true)}
          style={{
            background: "#F97316",
            color: "#FFFFFF",
            border: "none",
            padding: "12px 18px",
            borderRadius: "12px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          + Nouvel agent
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginBottom: "24px",
        }}
      >
        <StatCard title="Agents" value={isStatsLoading ? "..." : stats?.total || 0} trend="Au total" icon={Users} />
        <StatCard title="Départements" value={isStatsLoading ? "..." : stats?.departments || 0} trend="Services" icon={Briefcase} />
        <StatCard title="Dossiers" value={isStatsLoading ? "..." : stats?.totalDossiers || 0} trend="Sur la plateforme" icon={CheckCircle2} />
        <StatCard title="Performance" value="94%" trend="Moyenne" icon={TrendingUp} />
      </div>

      <div
        style={{
          background: "#FFFFFF",
          border: "1px solid #E5E7EB",
          borderRadius: "18px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "20px",
            borderBottom: "1px solid #E5E7EB",
          }}
        >
          <SearchInput 
            placeholder="Rechercher un agent..." 
            value={search}
            onChange={(e: any) => setSearch(e.target.value)}
          />
        </div>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr style={{ background: "#F9FAFB" }}>
              <th style={{ padding: "18px", textAlign: "left" }}>Agent</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Service</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Dossiers gérés</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Performance</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Statut</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={6} style={{ padding: "18px", textAlign: "center" }}>Chargement...</td>
              </tr>
            )}
            {!isLoading && (!agents || agents.length === 0) && (
              <tr>
                <td colSpan={6} style={{ padding: "18px", textAlign: "center" }}>Aucun agent trouvé</td>
              </tr>
            )}
            {agents?.map((agent: any) => (
              <tr
                key={agent.id}
                style={{
                  borderTop: "1px solid #E5E7EB",
                }}
              >
                <td style={{ padding: "18px" }}>
                  <strong>{agent.firstName} {agent.lastName}</strong>
                  <br />
                  <span
                    style={{
                      color: "#6B7280",
                      fontSize: "13px",
                    }}
                  >
                    {agent.email}
                  </span>
                </td>

                <td style={{ padding: "18px" }}>
                  <span style={{ fontWeight: 600 }}>{agent.department?.name || 'Non assigné'}</span>
                </td>

                <td style={{ padding: "18px" }}>{agent._count?.assignedRequests || 0}</td>

                <td style={{ padding: "18px" }}>
                  {agent._count?.assignedRequests > 0 ? Math.round((agent._count?.documentsIssued || 0) / agent._count?.assignedRequests * 100) : 0}%
                </td>

                <td style={{ padding: "18px" }}>
                  <span
                    style={{
                      background: agent.isActive ? "#DCFCE7" : "#FEE2E2",
                      color: agent.isActive ? "#15803D" : "#DC2626",
                      padding: "6px 12px",
                      borderRadius: "999px",
                      fontSize: "12px",
                      fontWeight: 600,
                    }}
                  >
                    {agent.isActive ? "Actif" : "Inactif"}
                  </span>
                </td>

                <td style={{ padding: "18px" }}>
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                    }}
                  >
                    <button
                      onClick={() => navigate(`/admin/agents/${agent.id}`)}
                      style={{
                        background: "#FFF7ED",
                        color: "#F97316",
                        border: "none",
                        padding: "8px 12px",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      Détails
                    </button>

                    <button
                      onClick={() => toggleStatus(agent.id)}
                      style={{
                        background: agent.isActive ? "#FEE2E2" : "#DCFCE7",
                        color: agent.isActive ? "#DC2626" : "#15803D",
                        border: "none",
                        padding: "8px 12px",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      {agent.isActive ? "Désactiver" : "Activer"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
