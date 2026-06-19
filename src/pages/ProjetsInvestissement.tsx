import {
  Briefcase,
  Building2,
  CheckCircle2,
  TrendingUp,
  Plus,
  X,
  Trash2,
  Pencil,
} from "lucide-react";

import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";
import SearchInput from "../components/ui/SearchInput";
import StatusBadge from "../components/ui/StatusBadge";
import {
  useInvestmentProjects,
  useInvestmentProjectsStats,
  useCreateInvestmentProject,
  useUpdateInvestmentProject,
  useDeleteInvestmentProject,
} from "../hooks/useInvestmentProjects";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// -------- Utilitaire rôle --------
function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    return {};
  }
}

// -------- Modal Projet --------
const STATUSES = [
  { value: "PLANNED", label: "Planifié" },
  { value: "IN_PROGRESS", label: "En cours" },
  { value: "COMPLETED", label: "Terminé" },
  { value: "CANCELLED", label: "Annulé" },
];

function ProjectModal({
  title,
  initial,
  onClose,
  onSubmit,
  loading,
}: {
  title: string;
  initial?: any;
  onClose: () => void;
  onSubmit: (data: any) => void;
  loading?: boolean;
}) {
  const [form, setForm] = useState({
    name: initial?.name || initial?.title || "",
    description: initial?.description || "",
    budget: initial?.budget || "",
    company: initial?.company || initial?.contractor || "",
    progress: initial?.progress ?? 0,
    status: initial?.status || "PLANNED",
    startDate: initial?.startDate ? initial.startDate.slice(0, 10) : "",
    endDate: initial?.endDate ? initial.endDate.slice(0, 10) : "",
  });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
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
      <div style={{ background: "#FFF", borderRadius: "24px", padding: "32px", width: "540px", maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,.15)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <h2 style={{ margin: 0, fontSize: "20px" }}>{title}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={22} color="#6B7280" /></button>
        </div>

        <label style={{ display: "block", fontWeight: 600, marginBottom: "4px", color: "#374151" }}>Nom du projet *</label>
        <input value={form.name} onChange={set("name")} placeholder="Ex: Réhabilitation des routes" style={inputStyle} />

        <label style={{ display: "block", fontWeight: 600, marginBottom: "4px", color: "#374151" }}>Description</label>
        <textarea value={form.description} onChange={set("description")} rows={3} placeholder="Objectifs et description..." style={{ ...inputStyle, resize: "vertical" }} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
          <div>
            <label style={{ display: "block", fontWeight: 600, marginBottom: "4px", color: "#374151" }}>Budget (FCFA) *</label>
            <input type="number" value={form.budget} onChange={set("budget")} placeholder="0" style={inputStyle} />
          </div>
          <div>
            <label style={{ display: "block", fontWeight: 600, marginBottom: "4px", color: "#374151" }}>Avancement (%)</label>
            <input type="number" min={0} max={100} value={form.progress} onChange={set("progress")} placeholder="0" style={inputStyle} />
          </div>
        </div>

        <label style={{ display: "block", fontWeight: 600, marginBottom: "4px", color: "#374151" }}>Entreprise / Prestataire</label>
        <input value={form.company} onChange={set("company")} placeholder="Nom de l'entreprise" style={inputStyle} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
          <div>
            <label style={{ display: "block", fontWeight: 600, marginBottom: "4px", color: "#374151" }}>Date de début</label>
            <input type="date" value={form.startDate} onChange={set("startDate")} style={inputStyle} />
          </div>
          <div>
            <label style={{ display: "block", fontWeight: 600, marginBottom: "4px", color: "#374151" }}>Date de fin</label>
            <input type="date" value={form.endDate} onChange={set("endDate")} style={inputStyle} />
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
          <button onClick={onClose} style={{ padding: "10px 20px", borderRadius: "10px", border: "1px solid #E5E7EB", background: "#FFF", cursor: "pointer", fontWeight: 600 }}>Annuler</button>
          <button
            onClick={() => {
              const dataToSubmit: any = { ...form, budget: Number(form.budget), progress: Number(form.progress) };
              if (!dataToSubmit.startDate) delete dataToSubmit.startDate;
              if (!dataToSubmit.endDate) delete dataToSubmit.endDate;
              if (!dataToSubmit.description) delete dataToSubmit.description;
              if (!dataToSubmit.company) delete dataToSubmit.company;
              onSubmit(dataToSubmit);
            }}
            disabled={!form.name || !form.budget || loading}
            style={{ padding: "10px 20px", borderRadius: "10px", border: "none", background: "#F97316", color: "#FFF", cursor: "pointer", fontWeight: 600 }}
          >
            {loading ? "Enregistrement..." : "Enregistrer"}
          </button>
        </div>
      </div>
    </div>
  );
}

// -------- Page principale --------
export default function ProjetsInvestissement() {
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [editingProject, setEditingProject] = useState<any>(null);

  const { data: projets, isLoading } = useInvestmentProjects({ search });
  const { data: stats, isLoading: isStatsLoading } = useInvestmentProjectsStats();
  const { mutate: createProject, isPending: isCreating } = useCreateInvestmentProject();
  const { mutate: updateProject, isPending: isUpdating } = useUpdateInvestmentProject();
  const { mutate: deleteProject } = useDeleteInvestmentProject();
  const navigate = useNavigate();

  const user = getCurrentUser();
  const isAdmin = user.role === "ADMIN" || user.role === "SUPER_ADMIN";

  const handleCreate = (data: any) => {
    const payload = { ...data };
    delete payload.status; // status is not allowed in CreateInvestmentProjectDto
    createProject(payload, { onSuccess: () => setShowCreate(false) });
  };

  const handleUpdate = (data: any) => {
    if (!editingProject) return;
    updateProject({ id: editingProject.id, data }, { onSuccess: () => setEditingProject(null) });
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Supprimer ce projet ? Cette action est irréversible.")) {
      deleteProject(id);
    }
  };

  return (
    <div>
      <PageHeader title="Projets d'investissement" subtitle="Suivi des projets municipaux et des investissements" />

      {showCreate && (
        <ProjectModal
          title="Nouveau projet d'investissement"
          onClose={() => setShowCreate(false)}
          onSubmit={handleCreate}
          loading={isCreating}
        />
      )}
      {editingProject && (
        <ProjectModal
          title={`Modifier — ${editingProject.name || editingProject.title}`}
          initial={editingProject}
          onClose={() => setEditingProject(null)}
          onSubmit={handleUpdate}
          loading={isUpdating}
        />
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "20px", marginBottom: "24px" }}>
        <StatCard title="Projets" value={isStatsLoading ? "..." : stats?.total || 0} trend="Au total" icon={Briefcase} />
        <StatCard title="Budget global" value={isStatsLoading ? "..." : `${((stats?.totalBudget || 0) / 1_000_000).toFixed(0)} M FCFA`} trend="Alloué" icon={Building2} />
        <StatCard title="Terminés" value={isStatsLoading ? "..." : stats?.completed || 0} trend="Historique" icon={CheckCircle2} />
        <StatCard title="Avancement moyen" value={isStatsLoading ? "..." : `${Math.round(stats?.avgProgress || 0)}%`} trend="Global" icon={TrendingUp} />
      </div>

      <div style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "24px", overflow: "hidden" }}>
        <div style={{ padding: "20px", borderBottom: "1px solid #E5E7EB", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <SearchInput
            placeholder="Rechercher un projet..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {isAdmin && (
            <button
              onClick={() => setShowCreate(true)}
              style={{ marginLeft: "16px", background: "#F97316", color: "#FFF", border: "none", padding: "11px 18px", borderRadius: "12px", cursor: "pointer", fontWeight: 600, display: "flex", alignItems: "center", gap: "6px", whiteSpace: "nowrap" }}
            >
              <Plus size={16} />
              Créer un projet
            </button>
          )}
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#F9FAFB" }}>
              <th style={{ padding: "18px", textAlign: "left" }}>Projet</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Budget</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Entreprise</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Avancement</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Statut</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {isLoading && (
              <tr><td colSpan={6} style={{ padding: "18px", textAlign: "center" }}>Chargement...</td></tr>
            )}
            {!isLoading && (!projets || projets.length === 0) && (
              <tr><td colSpan={6} style={{ padding: "18px", textAlign: "center", color: "#9CA3AF" }}>Aucun projet trouvé</td></tr>
            )}
            {projets?.map((projet: any) => (
              <tr key={projet.id} style={{ borderTop: "1px solid #E5E7EB" }}>
                <td style={{ padding: "18px" }}>
                  <strong>{projet.name || projet.title}</strong>
                  <br />
                  <span style={{ color: "#6B7280", fontSize: "13px" }}>{projet.id.slice(0, 8).toUpperCase()}</span>
                </td>
                <td style={{ padding: "18px" }}>{(projet.budget || 0).toLocaleString("fr-FR")} FCFA</td>
                <td style={{ padding: "18px" }}>{projet.company || projet.contractor || "—"}</td>
                <td style={{ padding: "18px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ width: "80px", height: "6px", background: "#E5E7EB", borderRadius: "999px" }}>
                      <div style={{ width: `${projet.progress || 0}%`, height: "100%", background: "#F97316", borderRadius: "999px" }} />
                    </div>
                    <span style={{ fontSize: "13px", color: "#374151" }}>{projet.progress || 0}%</span>
                  </div>
                </td>
                <td style={{ padding: "18px" }}>
                  <StatusBadge status={projet.status} />
                </td>
                <td style={{ padding: "18px" }}>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      onClick={() => navigate(`/admin/projects/${projet.id}`)}
                      style={{ border: "1px solid #E5E7EB", background: "#FFF", borderRadius: "10px", padding: "8px 12px", cursor: "pointer", fontSize: "13px" }}
                    >
                      Détails
                    </button>
                    {isAdmin && (
                      <>
                        <button
                          onClick={() => setEditingProject(projet)}
                          style={{ background: "#FFF7ED", color: "#F97316", border: "none", borderRadius: "10px", padding: "8px", cursor: "pointer" }}
                          title="Modifier"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(projet.id)}
                          style={{ background: "#FEE2E2", color: "#DC2626", border: "none", borderRadius: "10px", padding: "8px", cursor: "pointer" }}
                          title="Supprimer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </>
                    )}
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
