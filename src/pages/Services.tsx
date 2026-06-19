import {
  Building2,
  Users,
  FolderOpen,
  CheckCircle2,
  Pencil,
  Trash2,
  UserPlus,
  Plus,
  X,
  UserMinus,
} from "lucide-react";

import PageHeader from "../components/ui/PageHeader";
import SearchInput from "../components/ui/SearchInput";
import StatCard from "../components/ui/StatCard";
import {
  useServices,
  useCreateService,
  useUpdateService,
  useDeleteService,
  useAssignAgentToService,
  useRemoveAgentFromService,
} from "../hooks/useDepartments";
import { useUsers } from "../hooks/useUsers";
import { useState } from "react";

// ---------- Modal de création/édition d'un service ----------
function ServiceModal({
  initial,
  onClose,
  onSubmit,
  loading,
  title,
}: {
  initial?: { name: string; description: string };
  onClose: () => void;
  onSubmit: (data: { name: string; description: string }) => void;
  loading?: boolean;
  title: string;
}) {
  const [name, setName] = useState(initial?.name || "");
  const [description, setDescription] = useState(initial?.description || "");

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,.45)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
    }}>
      <div style={{
        background: "#FFF", borderRadius: "24px", padding: "32px",
        width: "480px", boxShadow: "0 20px 60px rgba(0,0,0,.15)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <h2 style={{ margin: 0, fontSize: "20px" }}>{title}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer" }}>
            <X size={22} color="#6B7280" />
          </button>
        </div>

        <label style={{ display: "block", fontWeight: 600, marginBottom: "6px", color: "#374151" }}>
          Nom du service *
        </label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: État Civil"
          style={{ width: "100%", padding: "12px 14px", borderRadius: "12px", border: "1px solid #E5E7EB", fontSize: "14px", marginBottom: "16px", boxSizing: "border-box" }}
        />

        <label style={{ display: "block", fontWeight: 600, marginBottom: "6px", color: "#374151" }}>
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          placeholder="Description du service..."
          style={{ width: "100%", padding: "12px 14px", borderRadius: "12px", border: "1px solid #E5E7EB", fontSize: "14px", marginBottom: "24px", boxSizing: "border-box", resize: "vertical" }}
        />

        <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "10px 20px", borderRadius: "10px", border: "1px solid #E5E7EB", background: "#FFF", cursor: "pointer", fontWeight: 600 }}>
            Annuler
          </button>
          <button
            onClick={() => onSubmit({ name, description })}
            disabled={!name.trim() || loading}
            style={{ padding: "10px 20px", borderRadius: "10px", border: "none", background: "#F97316", color: "#FFF", cursor: "pointer", fontWeight: 600 }}
          >
            {loading ? "Enregistrement..." : "Enregistrer"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- Modal d'affectation d'agents ----------
function AssignAgentModal({
  service,
  allAgents,
  onClose,
  onAssign,
  onRemove,
  loadingAssign,
}: {
  service: any;
  allAgents: any[];
  onClose: () => void;
  onAssign: (agentId: string) => void;
  onRemove: (agentId: string) => void;
  loadingAssign?: boolean;
}) {
  const assignedIds = (service.agents || []).map((a: any) => a.id);
  const unassigned = allAgents.filter((a) => !a.departmentId && !assignedIds.includes(a.id));

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,.45)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
    }}>
      <div style={{
        background: "#FFF", borderRadius: "24px", padding: "32px",
        width: "560px", maxHeight: "80vh", overflowY: "auto",
        boxShadow: "0 20px 60px rgba(0,0,0,.15)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h2 style={{ margin: 0, fontSize: "18px" }}>Agents — {service.name}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer" }}>
            <X size={22} color="#6B7280" />
          </button>
        </div>

        {service.agents?.length > 0 && (
          <>
            <p style={{ fontWeight: 600, color: "#374151", marginBottom: "8px" }}>Agents affectés</p>
            {service.agents.map((agent: any) => (
              <div key={agent.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", background: "#F9FAFB", borderRadius: "10px", marginBottom: "8px" }}>
                <span>{agent.firstName} {agent.lastName} <span style={{ color: "#9CA3AF", fontSize: "12px" }}>({agent.email})</span></span>
                <button
                  onClick={() => onRemove(agent.id)}
                  style={{ background: "#FEE2E2", color: "#DC2626", border: "none", padding: "6px 10px", borderRadius: "8px", cursor: "pointer" }}
                  title="Retirer du service"
                >
                  <UserMinus size={14} />
                </button>
              </div>
            ))}
          </>
        )}

        {unassigned.length > 0 && (
          <>
            <p style={{ fontWeight: 600, color: "#374151", marginBottom: "8px", marginTop: "16px" }}>Agents disponibles</p>
            {unassigned.map((agent) => (
              <div key={agent.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", border: "1px solid #E5E7EB", borderRadius: "10px", marginBottom: "8px" }}>
                <span>{agent.firstName} {agent.lastName} <span style={{ color: "#9CA3AF", fontSize: "12px" }}>({agent.email})</span></span>
                <button
                  onClick={() => onAssign(agent.id)}
                  disabled={loadingAssign}
                  style={{ background: "#DCFCE7", color: "#15803D", border: "none", padding: "6px 10px", borderRadius: "8px", cursor: "pointer" }}
                  title="Affecter au service"
                >
                  <UserPlus size={14} />
                </button>
              </div>
            ))}
          </>
        )}

        {unassigned.length === 0 && service.agents?.length === 0 && (
          <p style={{ color: "#9CA3AF", textAlign: "center" }}>Aucun agent disponible</p>
        )}
      </div>
    </div>
  );
}

// ---------- Page principale Services ----------
export default function Services() {
  const [search, setSearch] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingService, setEditingService] = useState<any>(null);
  const [assigningService, setAssigningService] = useState<any>(null);

  const { data: services, isLoading } = useServices();
  const { data: allAgents } = useUsers({ role: "AGENT" });

  const { mutate: createService, isPending: isCreating } = useCreateService();
  const { mutate: updateService, isPending: isUpdating } = useUpdateService();
  const { mutate: deleteService } = useDeleteService();
  const { mutate: assignAgent, isPending: isAssigning } = useAssignAgentToService();
  const { mutate: removeAgent } = useRemoveAgentFromService();

  const filtered = services?.filter((s: any) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    (s.description && s.description.toLowerCase().includes(search.toLowerCase()))
  );

  const totalServices = services?.length || 0;
  const totalAgents = services?.reduce((sum: number, s: any) => sum + (s._count?.agents || 0), 0) || 0;
  const totalRequestTypes = services?.reduce((sum: number, s: any) => sum + (s._count?.requestTypes || 0), 0) || 0;

  const handleCreate = (data: { name: string; description: string }) => {
    createService(data, {
      onSuccess: () => setShowCreateModal(false),
    });
  };

  const handleUpdate = (data: { name: string; description: string }) => {
    if (!editingService) return;
    updateService({ id: editingService.id, data }, {
      onSuccess: () => setEditingService(null),
    });
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Supprimer ce service ? Cette action est irréversible.")) {
      deleteService(id);
    }
  };

  return (
    <div>
      <PageHeader
        title="Gestion des services municipaux"
        subtitle="Organisation et configuration des services administratifs"
      />

      {showCreateModal && (
        <ServiceModal
          title="Nouveau service municipal"
          onClose={() => setShowCreateModal(false)}
          onSubmit={handleCreate}
          loading={isCreating}
        />
      )}

      {editingService && (
        <ServiceModal
          title={`Modifier — ${editingService.name}`}
          initial={{ name: editingService.name, description: editingService.description || "" }}
          onClose={() => setEditingService(null)}
          onSubmit={handleUpdate}
          loading={isUpdating}
        />
      )}

      {assigningService && (() => {
        const freshService = services?.find((s: any) => s.id === assigningService.id) || assigningService;
        return (
          <AssignAgentModal
            service={freshService}
            allAgents={allAgents || []}
            onClose={() => setAssigningService(null)}
            onAssign={(agentId) => assignAgent({ serviceId: freshService.id, agentId })}
            onRemove={(agentId) => removeAgent({ serviceId: freshService.id, agentId })}
            loadingAssign={isAssigning}
          />
        );
      })()}

      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "24px" }}>
        <button
          onClick={() => setShowCreateModal(true)}
          style={{
            background: "#F97316", color: "#FFFFFF", border: "none",
            padding: "12px 20px", borderRadius: "14px", cursor: "pointer",
            fontWeight: 600, display: "flex", alignItems: "center", gap: "8px",
          }}
        >
          <Plus size={18} />
          Nouveau service
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "20px", marginBottom: "24px" }}>
        <StatCard title="Services" value={isLoading ? "..." : totalServices} trend="Au total" icon={Building2} />
        <StatCard title="Agents affectés" value={isLoading ? "..." : totalAgents} trend="Actifs" icon={Users} />
        <StatCard title="Types de demande" value={isLoading ? "..." : totalRequestTypes} trend="Configurés" icon={FolderOpen} />
        <StatCard title="Services actifs" value={isLoading ? "..." : `${totalServices > 0 ? 100 : 0}%`} trend="En ligne" icon={CheckCircle2} />
      </div>

      <div style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "24px", overflow: "hidden" }}>
        <div style={{ padding: "20px", borderBottom: "1px solid #E5E7EB" }}>
          <SearchInput
            placeholder="Rechercher un service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#F9FAFB" }}>
              <th style={{ padding: "18px", textAlign: "left" }}>Service</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Description</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Agents</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Types de demande</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Statut</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {isLoading && (
              <tr><td colSpan={6} style={{ padding: "18px", textAlign: "center" }}>Chargement...</td></tr>
            )}
            {!isLoading && (!filtered || filtered.length === 0) && (
              <tr><td colSpan={6} style={{ padding: "18px", textAlign: "center", color: "#9CA3AF" }}>Aucun service trouvé</td></tr>
            )}
            {filtered?.map((service: any) => (
              <tr key={service.id} style={{ borderTop: "1px solid #E5E7EB" }}>
                <td style={{ padding: "18px" }}>
                  <div style={{ fontWeight: 600 }}>{service.name}</div>
                  <div style={{ fontSize: "13px", color: "#6B7280" }}>{service.id.slice(0, 8).toUpperCase()}</div>
                </td>
                <td style={{ padding: "18px", color: "#6B7280", fontSize: "14px" }}>
                  {service.description || "—"}
                </td>
                <td style={{ padding: "18px" }}>
                  <span style={{ fontWeight: 600 }}>{service._count?.agents || 0}</span>
                </td>
                <td style={{ padding: "18px" }}>
                  <span style={{ fontWeight: 600 }}>{service._count?.requestTypes || 0}</span>
                </td>
                <td style={{ padding: "18px" }}>
                  <span style={{ background: "#DCFCE7", color: "#15803D", padding: "6px 12px", borderRadius: "999px", fontSize: "12px", fontWeight: 600 }}>
                    Actif
                  </span>
                </td>
                <td style={{ padding: "18px" }}>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      onClick={() => setAssigningService(service)}
                      style={{ background: "#DBEAFE", color: "#1D4ED8", border: "none", padding: "8px 10px", borderRadius: "8px", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", fontSize: "13px" }}
                      title="Gérer les agents"
                    >
                      <UserPlus size={14} />
                      Agents
                    </button>
                    <button
                      onClick={() => setEditingService(service)}
                      style={{ background: "#FFF7ED", color: "#F97316", border: "none", padding: "8px 10px", borderRadius: "8px", cursor: "pointer" }}
                      title="Modifier"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(service.id)}
                      style={{ background: "#FEE2E2", color: "#DC2626", border: "none", padding: "8px 10px", borderRadius: "8px", cursor: "pointer" }}
                      title="Supprimer"
                    >
                      <Trash2 size={14} />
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
