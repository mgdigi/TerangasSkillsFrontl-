import {
  FolderOpen,
  Search,
  CheckCircle2,
  AlertTriangle,
  Eye,
  CheckCircle,
} from "lucide-react";

import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";
import SearchInput from "../components/ui/SearchInput";
import { useMissingDocuments, useUpdateMissingDocumentStatus } from "../hooks/useMissingDocuments";
import { useState } from "react";
import StatusBadge from "../components/ui/StatusBadge";
import { useNavigate } from "react-router-dom";

export default function LostDocuments() {
  const [search, setSearch] = useState("");
  const { data: documents, isLoading } = useMissingDocuments({ search });
  const { mutate: updateStatus } = useUpdateMissingDocumentStatus();
  const navigate = useNavigate();

  const total = documents?.length || 0;
  const lost = documents?.filter((d: any) => d.status === "LOST").length || 0;
  const found = documents?.filter((d: any) => d.status === "FOUND").length || 0;
  const returned = documents?.filter((d: any) => d.status === "RETURNED").length || 0;

  return (
    <div>
      <PageHeader
        title="Documents perdus"
        subtitle="Gestion des déclarations de perte et des documents retrouvés"
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginBottom: "24px",
        }}
      >
        <StatCard title="Déclarations" value={isLoading ? "..." : total} trend="Au total" icon={FolderOpen} />
        <StatCard title="Perdus" value={isLoading ? "..." : lost} trend="En recherche" icon={AlertTriangle} />
        <StatCard title="Retrouvés" value={isLoading ? "..." : found} trend="En mairie" icon={CheckCircle2} />
        <StatCard title="Remis" value={isLoading ? "..." : returned} trend="Aux citoyens" icon={Search} />
      </div>

      <div
        style={{
          background: "#FFFFFF",
          border: "1px solid #E5E7EB",
          borderRadius: "24px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "20px",
            borderBottom: "1px solid #E5E7EB",
          }}
        >
          <div style={{ width: "350px" }}>
            <SearchInput 
              placeholder="Rechercher un document..." 
              value={search}
              onChange={(e: any) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr style={{ background: "#F8FAFC" }}>
              <th style={{ padding: "18px", textAlign: "left" }}>Référence</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Titre</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Signalé par</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Date</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Statut</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Action</th>
            </tr>
          </thead>

          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={6} style={{ padding: "18px", textAlign: "center" }}>Chargement...</td>
              </tr>
            )}
            {!isLoading && (!documents || documents.length === 0) && (
              <tr>
                <td colSpan={6} style={{ padding: "18px", textAlign: "center" }}>Aucun document trouvé</td>
              </tr>
            )}
            {documents?.map((doc: any) => (
              <tr
                key={doc.id}
                style={{
                  borderTop: "1px solid #E5E7EB",
                }}
              >
                <td style={{ padding: "18px" }}>{doc.id.slice(0, 8).toUpperCase()}</td>
                <td style={{ padding: "18px" }}>{doc.title}</td>
                <td style={{ padding: "18px" }}>{doc.reportedBy?.firstName} {doc.reportedBy?.lastName}</td>
                <td style={{ padding: "18px" }}>{new Date(doc.createdAt).toLocaleDateString("fr-FR")}</td>

                <td style={{ padding: "18px" }}>
                  <StatusBadge status={doc.status} />
                </td>

                <td style={{ padding: "18px" }}>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      onClick={() => navigate(`/admin/lost-documents/${doc.id}`)}
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "12px",
                        border: "1px solid #E5E7EB",
                        background: "#FFFFFF",
                        cursor: "pointer",
                      }}
                      title="Voir les détails"
                    >
                      <Eye size={16} />
                    </button>
                    {doc.status === 'LOST' && (
                      <button
                        onClick={() => updateStatus({ id: doc.id, status: 'FOUND' })}
                        style={{
                          width: "38px",
                          height: "38px",
                          border: "none",
                          background: "#DCFCE7",
                          color: "#15803D",
                          borderRadius: "12px",
                          cursor: "pointer",
                        }}
                        title="Marquer comme retrouvé"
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
    </div>
  );
}
