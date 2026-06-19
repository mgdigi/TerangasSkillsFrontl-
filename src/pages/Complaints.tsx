import {
  AlertTriangle,
  Clock3,
  CheckCircle2,
  MapPin,
  Eye,
  CheckCircle,
} from "lucide-react";

import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";
import SearchInput from "../components/ui/SearchInput";
import ComplaintsMap from "../components/maps/ComplaintsMap";
import { useComplaints, useUpdateComplaintStatus } from "../hooks/useComplaints";
import { useState } from "react";
import StatusBadge from "../components/ui/StatusBadge";
import { useNavigate } from "react-router-dom";

export default function Complaints() {
  const [search, setSearch] = useState("");
  const { data: complaints, isLoading } = useComplaints({ search });
  const { mutate: updateStatus } = useUpdateComplaintStatus();
  const navigate = useNavigate();

  const total = complaints?.length || 0;
  const pending = complaints?.filter((c: any) => c.status === "OPEN" || c.status === "IN_PROGRESS").length || 0;
  const resolved = complaints?.filter((c: any) => c.status === "RESOLVED").length || 0;

  return (
    <div>
      <PageHeader
        title="Réclamations citoyennes"
        subtitle="Suivi des incidents et interventions"
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginBottom: "24px",
        }}
      >
        <StatCard
          title="Réclamations"
          value={isLoading ? "..." : total}
          trend="Au total"
          icon={AlertTriangle}
        />

        <StatCard
          title="En attente"
          value={isLoading ? "..." : pending}
          trend="À traiter"
          icon={Clock3}
        />

        <StatCard
          title="Résolues"
          value={isLoading ? "..." : resolved}
          trend="Clôturées"
          icon={CheckCircle2}
        />

        <StatCard
          title="Zones critiques"
          value="12"
          trend="Actives"
          icon={MapPin}
        />
      </div>

      <div
        style={{
          background: "#FFFFFF",
          border: "1px solid #E5E7EB",
          borderRadius: "24px",
          overflow: "hidden",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            padding: "20px",
            borderBottom: "1px solid #E5E7EB",
          }}
        >
          <SearchInput 
            placeholder="Rechercher une réclamation..." 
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
            <tr
              style={{
                background: "#F9FAFB",
              }}
            >
              <th style={{ padding: "18px", textAlign: "left" }}>
                Référence
              </th>

              <th style={{ padding: "18px", textAlign: "left" }}>
                Sujet
              </th>

              <th style={{ padding: "18px", textAlign: "left" }}>
                Citoyen
              </th>

              <th style={{ padding: "18px", textAlign: "left" }}>
                Localisation
              </th>

              <th style={{ padding: "18px", textAlign: "left" }}>
                Statut
              </th>

              <th style={{ padding: "18px", textAlign: "left" }}>
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={6} style={{ padding: "18px", textAlign: "center" }}>Chargement...</td>
              </tr>
            )}
            {!isLoading && (!complaints || complaints.length === 0) && (
              <tr>
                <td colSpan={6} style={{ padding: "18px", textAlign: "center" }}>Aucune réclamation trouvée</td>
              </tr>
            )}
            {complaints?.map((complaint: any) => (
              <tr
                key={complaint.id}
                style={{
                  borderTop: "1px solid #E5E7EB",
                }}
              >
                <td style={{ padding: "18px" }}>
                  {complaint.id.slice(0, 8).toUpperCase()}
                </td>

                <td style={{ padding: "18px" }}>
                  {complaint.title}
                </td>

                <td style={{ padding: "18px" }}>
                  {complaint.citizen?.firstName} {complaint.citizen?.lastName}
                </td>

                <td style={{ padding: "18px" }}>
                  Lat: {complaint.latitude?.toFixed(2)}, Lng: {complaint.longitude?.toFixed(2)}
                </td>

                <td style={{ padding: "18px" }}>
                  <StatusBadge status={complaint.status} />
                </td>

                <td style={{ padding: "18px" }}>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      onClick={() => navigate(`/admin/complaints/${complaint.id}`)}
                      style={{
                        border: "1px solid #E5E7EB",
                        background: "#FFFFFF",
                        borderRadius: "10px",
                        padding: "8px",
                        cursor: "pointer",
                      }}
                      title="Voir les détails"
                    >
                      <Eye size={16} />
                    </button>
                    {complaint.status !== 'RESOLVED' && (
                      <button
                        onClick={() => updateStatus({ id: complaint.id, status: 'RESOLVED' })}
                        style={{
                          border: "none",
                          background: "#DCFCE7",
                          color: "#15803D",
                          borderRadius: "10px",
                          padding: "8px",
                          cursor: "pointer",
                        }}
                        title="Marquer comme résolue"
                      >
                        <CheckCircle size={16} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        style={{
          background: "#FFFFFF",
          borderRadius: "24px",
          border: "1px solid #E5E7EB",
          padding: "20px",
        }}
      >
        <h3>Carte des réclamations</h3>

        <ComplaintsMap />
      </div>
    </div>
  );
}
