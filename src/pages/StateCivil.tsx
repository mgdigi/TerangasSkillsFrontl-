import {
  FileText,
  Clock3,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";
import RequestFilters from "../components/ui/RequestFilters";
import StateCivilTable from "../components/tables/StateCivilTable";
import { useDepartments } from "../hooks/useDepartments";
import { useRequestsStats } from "../hooks/useRequests";

export default function Requests() {
  const { data: departments } = useDepartments();
  const stateCivilDept = departments?.find((d: any) => d.name === "État Civil");

  const { data: stats, isLoading } = useRequestsStats(stateCivilDept?.id);

  return (
    <div>
      <PageHeader
        title="État Civil"
        subtitle="Gestion des demandes d'état civil"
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
          title="Total demandes"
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
      <StateCivilTable departmentId={stateCivilDept?.id} />
    </div>
  );
}
