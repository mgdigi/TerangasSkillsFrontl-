import {
  FileText,
  Clock3,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";
import RequestFilters from "../components/ui/RequestFilters";
import VoirieTable from "../components/tables/VoirieTable";
import { useDepartments } from "../hooks/useDepartments";
import { useRequestsStats } from "../hooks/useRequests";

export default function Requests() {
  const { data: departments } = useDepartments();
  const voirieDept = departments?.find((d: any) => d.name === "Voirie");

  const { data: stats, isLoading } = useRequestsStats(voirieDept?.id);

  return (
    <div>
      <PageHeader
        title="Voirie"
        subtitle="Gestion des signalements et interventions"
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
          title="Signalements"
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
      <VoirieTable departmentId={voirieDept?.id} />
    </div>
  );
}
