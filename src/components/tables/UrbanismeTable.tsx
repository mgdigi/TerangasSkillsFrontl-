import {
  Eye,
  Download,
  UserCheck,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import SearchInput from "../ui/SearchInput";
import StatusBadge from "../ui/StatusBadge";
import { useRequests, useUpdateRequestStatus } from "../../hooks/useRequests";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UrbanismeTable({ departmentId }: { departmentId?: string }) {
  const [search, setSearch] = useState("");
  const { data: requests, isLoading } = useRequests({ departmentId, search });
  const { mutate: updateStatus } = useUpdateRequestStatus();
  const navigate = useNavigate();

  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: "24px",
        border: "1px solid #E5E7EB",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "24px",
          borderBottom: "1px solid #E5E7EB",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ width: "350px" }}>
          <SearchInput 
            placeholder="Rechercher une demande..." 
            value={search}
            onChange={(e: any) => setSearch(e.target.value)}
          />
        </div>

        <button
          style={{
            height: "44px",
            padding: "0 16px",
            borderRadius: "14px",
            border: "none",
            background: "#F97316",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          <Download size={16} />
          Exporter
        </button>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr style={{ background: "#F9FAFB" }}>
            <th style={{ padding: "18px", textAlign: "left" }}>Référence</th>
            <th style={{ padding: "18px", textAlign: "left" }}>Citoyen</th>
            <th style={{ padding: "18px", textAlign: "left" }}>Type de demande</th>
            <th style={{ padding: "18px", textAlign: "left" }}>Service</th>
            <th style={{ padding: "18px", textAlign: "left" }}>Agent</th>
            <th style={{ padding: "18px", textAlign: "left" }}>Statut</th>
            <th style={{ padding: "18px", textAlign: "left" }}>Date</th>
            <th style={{ padding: "18px", textAlign: "left" }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {isLoading && (
            <tr>
              <td colSpan={8} style={{ padding: "18px", textAlign: "center" }}>
                Chargement...
              </td>
            </tr>
          )}
          {!isLoading && requests?.length === 0 && (
            <tr>
              <td colSpan={8} style={{ padding: "18px", textAlign: "center" }}>
                Aucune demande trouvée.
              </td>
            </tr>
          )}
          {requests?.map((request: any) => (
            <tr
              key={request.id}
              style={{
                borderTop: "1px solid #F3F4F6",
              }}
            >
              <td style={{ padding: "18px", fontWeight: 600 }}>
                {request.id.slice(0, 8).toUpperCase()}
              </td>

              <td style={{ padding: "18px" }}>
                {request.citizen?.firstName} {request.citizen?.lastName}
              </td>

              <td style={{ padding: "18px" }}>
                {request.requestType?.name}
              </td>

              <td style={{ padding: "18px" }}>
                {request.requestType?.department?.name}
              </td>

              <td style={{ padding: "18px" }}>
                {request.assignedAgent ? `${request.assignedAgent.firstName} ${request.assignedAgent.lastName}` : "Non assigné"}
              </td>

              <td style={{ padding: "18px" }}>
                <StatusBadge status={request.status} />
              </td>

              <td style={{ padding: "18px" }}>
                {new Date(request.createdAt).toLocaleDateString("fr-FR")}
              </td>

              <td style={{ padding: "18px" }}>
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                  }}
                >
                  <button
                    onClick={() => navigate(`/admin/requests/${request.id}`)}
                    style={{
                      border: "1px solid #E5E7EB",
                      background: "#FFFFFF",
                      borderRadius: "10px",
                      padding: "8px",
                      cursor: "pointer",
                    }}
                    title="Voir les détails"
                  >
                    <Eye size={15} />
                  </button>

                  <button
                    onClick={() => updateStatus({ id: request.id, status: 'IN_PROGRESS' })}
                    style={{
                      border: "none",
                      background: "#FFF7ED",
                      color: "#F97316",
                      borderRadius: "10px",
                      padding: "8px",
                      cursor: "pointer",
                    }}
                    title="Mettre en cours"
                  >
                    <UserCheck size={15} />
                  </button>

                  <button
                    onClick={() => updateStatus({ id: request.id, status: 'VALIDATED' })}
                    style={{
                      border: "none",
                      background: "#DCFCE7",
                      color: "#15803D",
                      borderRadius: "10px",
                      padding: "8px",
                      cursor: "pointer",
                    }}
                    title="Valider"
                  >
                    <CheckCircle2 size={15} />
                  </button>

                  <button
                    onClick={() => updateStatus({ id: request.id, status: 'REJECTED' })}
                    style={{
                      border: "none",
                      background: "#FEE2E2",
                      color: "#DC2626",
                      borderRadius: "10px",
                      padding: "8px",
                      cursor: "pointer",
                    }}
                    title="Rejeter"
                  >
                    <XCircle size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
