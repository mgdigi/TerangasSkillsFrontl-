import {
  FileText,
  Clock3,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";
import RequestFilters from "../components/ui/RequestFilters";
import UrbanismeTable from "../components/tables/UrbanismeTable";
import { useDepartments } from "../hooks/useDepartments";
import { useRequestsStats } from "../hooks/useRequests";

export default function Requests() {
  const { data: departments } = useDepartments();
  const urbanismeDept = departments?.find((d: any) => d.name === "Urbanisme");

  const { data: stats, isLoading } = useRequestsStats(urbanismeDept?.id);

  return (
    <div>
      <PageHeader
        title="Urbanisme"
        subtitle="Gestion des demandes d'urbanisme"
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
          title="Demandes urbanisme"
          value={isLoading ? "..." : stats?.total || 0}
          trend="Au total"
          icon={FileText}
        />

        <StatCard
          title="En attente"
          value={isLoading ? "..." : stats?.pending || 0}
          trend="À traiter"
          icon={Clock3}
        />

        <StatCard
          title="Validées"
          value={isLoading ? "..." : stats?.completed || 0}
          trend="Historique"
          icon={CheckCircle2}
        />

        <StatCard
          title="Rejetées"
          value={isLoading ? "..." : stats?.rejected || 0}
          trend="Non conformes"
          icon={AlertTriangle}
        />
      </div>
      <RequestFilters />
      <UrbanismeTable departmentId={urbanismeDept?.id} />
    </div>
  );
}
