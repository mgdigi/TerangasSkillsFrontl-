import {
  Download,
  Eye,
  Lock,
  Unlock,
  Users as UsersIcon,
  UserCheck,
  UserPlus,
  ShieldCheck,
} from "lucide-react";

import SearchInput from "../components/ui/SearchInput";
import StatusBadge from "../components/ui/StatusBadge";
import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";
import { useUsers, useCitizensStats, useToggleUserStatus } from "../hooks/useUsers";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Users() {
  const [search, setSearch] = useState("");
  const { data: users, isLoading } = useUsers({ role: "CITIZEN", search });
  const { data: stats, isLoading: isStatsLoading } = useCitizensStats();
  const { mutate: toggleStatus } = useToggleUserStatus();
  const navigate = useNavigate();

  return (
    <div>
      <PageHeader
        title="Gestion des citoyens"
        subtitle="Consultation et suivi des comptes citoyens"
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginBottom: "24px",
        }}
      >
        <StatCard title="Total citoyens" value={isStatsLoading ? "..." : stats?.total || 0} trend="Au total" icon={UsersIcon} />
        <StatCard title="Comptes actifs" value={isStatsLoading ? "..." : stats?.active || 0} trend="En service" icon={UserCheck} />
        <StatCard title="Nouveaux inscrits" value={isStatsLoading ? "..." : stats?.newThisMonth || 0} trend="Ce mois" icon={UserPlus} />
        <StatCard title="Identités vérifiées" value={isStatsLoading ? "..." : stats?.active || 0} trend="Vérifiées" icon={ShieldCheck} />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "20px",
        }}
      >
        <div style={{ width: "350px" }}>
          <SearchInput 
            placeholder="Rechercher un citoyen..." 
            value={search}
            onChange={(e: any) => setSearch(e.target.value)}
          />
        </div>

        <button
          style={{
            padding: "12px 18px",
            borderRadius: "14px",
            border: "1px solid #E5E7EB",
            background: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            cursor: "pointer",
          }}
        >
          <Download size={16} />
          Exporter
        </button>
      </div>

      <div
        style={{
          background: "#FFFFFF",
          border: "1px solid #E5E7EB",
          borderRadius: "24px",
          overflow: "hidden",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr style={{ background: "#F9FAFB" }}>
              <th style={{ padding: "18px", textAlign: "left" }}>Citoyen</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Email</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Téléphone</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Statut</th>
              <th style={{ padding: "18px", textAlign: "left" }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={5} style={{ padding: "18px", textAlign: "center" }}>Chargement...</td>
              </tr>
            )}
            {!isLoading && (!users || users.length === 0) && (
              <tr>
                <td colSpan={5} style={{ padding: "18px", textAlign: "center" }}>Aucun citoyen trouvé</td>
              </tr>
            )}
            {users?.map((user: any) => (
              <tr key={user.id} style={{ borderTop: "1px solid #F1F5F9" }}>
                <td style={{ padding: "18px" }}>
                  <strong>{user.firstName} {user.lastName}</strong>
                  <br />
                  <span style={{ color: "#6B7280", fontSize: "13px" }}>
                    {user.id.slice(0, 8).toUpperCase()}
                  </span>
                </td>

                <td style={{ padding: "18px" }}>{user.email}</td>

                <td style={{ padding: "18px" }}>{user.phone || 'Non renseigné'}</td>

                <td style={{ padding: "18px" }}>
                  {user.isActive ? (
                    <StatusBadge status="Validée" />
                  ) : (
                    <StatusBadge status="Rejetée" />
                  )}
                </td>

                <td style={{ padding: "18px" }}>
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                    }}
                  >
                    <button
                      onClick={() => navigate(`/admin/citizens/${user.id}`)}
                      style={{
                        border: "1px solid #E5E7EB",
                        background: "#FFFFFF",
                        borderRadius: "10px",
                        padding: "8px",
                        cursor: "pointer",
                      }}
                      title="Voir le profil"
                    >
                      <Eye size={16} />
                    </button>

                    <button
                      onClick={() => toggleStatus(user.id)}
                      style={{
                        border: "none",
                        background: user.isActive ? "#FEE2E2" : "#DCFCE7",
                        color: user.isActive ? "#DC2626" : "#15803D",
                        borderRadius: "10px",
                        padding: "8px",
                        cursor: "pointer",
                      }}
                      title={user.isActive ? "Désactiver le compte" : "Activer le compte"}
                    >
                      {user.isActive ? <Lock size={16} /> : <Unlock size={16} />}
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
