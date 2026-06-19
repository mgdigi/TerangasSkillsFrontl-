import {
  Building2,
  Users,
  FolderOpen,
  CheckCircle2,
  Pencil,
} from "lucide-react";

import PageHeader from "../components/ui/PageHeader";
import SearchInput from "../components/ui/SearchInput";
import StatCard from "../components/ui/StatCard";
import { useDepartments } from "../hooks/useDepartments";
import { useState } from "react";

export default function Departments() {
  const [search, setSearch] = useState("");
  const { data: departments, isLoading } = useDepartments();

  const filteredDepartments = departments?.filter((dept: any) => 
    dept.name.toLowerCase().includes(search.toLowerCase()) ||
    (dept.description && dept.description.toLowerCase().includes(search.toLowerCase()))
  );

  const totalDepartments = departments?.length || 0;
  const totalAgents = departments?.reduce((sum: number, dept: any) => sum + (dept._count?.users || 0), 0) || 0;
  const totalRequests = departments?.reduce((sum: number, dept: any) => {
    return sum + (dept.requestTypes?.reduce((rSum: number, rt: any) => rSum + (rt._count?.requests || 0), 0) || 0);
  }, 0) || 0;

  return (
    <div>
      <PageHeader
        title="Gestion des départements"
        subtitle="Organisation des services administratifs"
      />

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "24px",
        }}
      >
        <button
          style={{
            background: "#F97316",
            color: "#FFFFFF",
            border: "none",
            padding: "12px 18px",
            borderRadius: "14px",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          + Nouveau département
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
        <StatCard
          title="Départements"
          value={isLoading ? "..." : totalDepartments}
          trend="Au total"
          icon={Building2}
        />

        <StatCard
          title="Agents"
          value={isLoading ? "..." : totalAgents}
          trend="Affectés"
          icon={Users}
        />

        <StatCard
          title="Dossiers"
          value={isLoading ? "..." : totalRequests}
          trend="Sur la plateforme"
          icon={FolderOpen}
        />

        <StatCard
          title="Services actifs"
          value={isLoading ? "..." : `${totalDepartments > 0 ? 100 : 0}%`}
          trend="En ligne"
          icon={CheckCircle2}
        />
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
          <SearchInput 
            placeholder="Rechercher un département..." 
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
                Département
              </th>

              <th style={{ padding: "18px", textAlign: "left" }}>
                Description
              </th>

              <th style={{ padding: "18px", textAlign: "left" }}>
                Agents
              </th>

              <th style={{ padding: "18px", textAlign: "left" }}>
                Types de demande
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
            {!isLoading && (!filteredDepartments || filteredDepartments.length === 0) && (
              <tr>
                <td colSpan={6} style={{ padding: "18px", textAlign: "center" }}>Aucun département trouvé</td>
              </tr>
            )}
            {filteredDepartments?.map((department: any) => (
              <tr
                key={department.id}
                style={{
                  borderTop: "1px solid #E5E7EB",
                }}
              >
                <td style={{ padding: "18px" }}>
                  <div style={{ fontWeight: 600 }}>
                    {department.name}
                  </div>

                  <div
                    style={{
                      fontSize: "13px",
                      color: "#6B7280",
                    }}
                  >
                    {department.id.slice(0, 8).toUpperCase()}
                  </div>
                </td>

                <td style={{ padding: "18px" }}>
                  {department.description || "Aucune description"}
                </td>

                <td style={{ padding: "18px" }}>
                  {department._count?.users || 0}
                </td>

                <td style={{ padding: "18px" }}>
                  {department._count?.requestTypes || 0}
                </td>

                <td style={{ padding: "18px" }}>
                  <span
                    style={{
                      background: "#DCFCE7",
                      color: "#15803D",
                      padding: "6px 12px",
                      borderRadius: "999px",
                      fontSize: "12px",
                      fontWeight: 600,
                    }}
                  >
                    Actif
                  </span>
                </td>

                <td style={{ padding: "18px" }}>
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                    }}
                  >
                    <button
                      style={{
                        border: "none",
                        background: "#FFF7ED",
                        color: "#F97316",
                        padding: "8px 12px",
                        borderRadius: "10px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <Pencil size={14} />
                      Modifier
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
