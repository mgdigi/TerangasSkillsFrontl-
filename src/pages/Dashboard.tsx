import {
  FileText,
  Clock3,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";
import PageCard from "../components/ui/PageCard";
import RequestsChart from "../components/charts/RequestsChart";

import KpiCard from "../components/common/KpiCard";
import ProgressBar from "../components/common/ProgressBar";

import { useDashboardStats, useDashboardAnalytics } from "../hooks/useDashboard";

export default function Dashboard() {
  const { data: stats, isLoading: isStatsLoading } = useDashboardStats();
  const { data: analytics, isLoading: isAnalyticsLoading } = useDashboardAnalytics();

  if (isStatsLoading || isAnalyticsLoading) {
    return <div style={{ padding: "40px", textAlign: "center" }}>Chargement du tableau de bord...</div>;
  }

  return (
    <div>
      <PageHeader
        title="Tableau de bord"
        subtitle="Suivi global des activités de la collectivité"
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "24px",
          marginBottom: "24px",
        }}
      >
        <StatCard
          title="Demandes"
          value={stats?.administrativeRequests?.total || 0}
          trend={`${stats?.administrativeRequests?.pending || 0} en attente`}
          icon={FileText}
        />

        <StatCard
          title="Citoyens"
          value={stats?.citizens?.total || 0}
          trend="Inscrits"
          icon={Clock3}
        />

        <StatCard
          title="Documents Délivrés"
          value={stats?.documents?.totalIssued || 0}
          trend="Au total"
          icon={CheckCircle2}
        />

        <StatCard
          title="Réclamations"
          value={stats?.complaints?.total || 0}
          trend={`${stats?.complaints?.open || 0} ouvertes`}
          icon={AlertTriangle}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "24px",
          marginBottom: "24px",
        }}
      >
        <PageCard
          title="Évolution des activités"
          subtitle="Demandes et traitements sur les derniers mois"
        >
          <RequestsChart data={analytics?.monthlyActivity || []} />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "12px",
              marginTop: "20px",
            }}
          >
            <KpiCard
              title="Demandes"
              value={stats?.administrativeRequests?.total || 0}
            />

            <KpiCard
              title="Traitées"
              value={stats?.administrativeRequests?.completed || 0}
            />

            <KpiCard
              title="Réclamations"
              value={stats?.complaints?.total || 0}
            />
          </div>
        </PageCard>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <PageCard
            title="Aperçu des Services"
            subtitle="Répartition des départements"
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              {stats?.departments?.slice(0, 3).map((dept: any) => (
                <div key={dept.id}>
                  <strong>{dept.name}</strong>
                  <div>{dept.agentsCount} agents affectés</div>
                  <small>{dept.requestTypesCount} types de demandes gérées</small>
                </div>
              ))}
              {(!stats?.departments || stats?.departments.length === 0) && (
                <div>Aucun département configuré</div>
              )}
            </div>
          </PageCard>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
        }}
      >
        <PageCard
          title="Répartition des demandes"
          subtitle="Par service"
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            {analytics?.departmentBreakdown?.map((dept: any) => (
              <div key={dept.name}>
                {dept.name} - {dept.percentage}%
                <ProgressBar value={dept.percentage} />
              </div>
            ))}
            {(!analytics?.departmentBreakdown || analytics.departmentBreakdown.length === 0) && (
              <div>Aucune donnée de répartition</div>
            )}
          </div>
        </PageCard>

        <PageCard
          title="Performance des agents"
          subtitle="Taux de traitement moyen"
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            {stats?.agentsPerformance?.slice(0, 5).map((agent: any) => (
              <div key={agent.id}>
                {agent.name} - {agent.performanceScore}%
                <ProgressBar
                  value={agent.performanceScore}
                  color="#16A34A"
                />
              </div>
            ))}
            {(!stats?.agentsPerformance || stats.agentsPerformance.length === 0) && (
              <div>Aucune performance enregistrée</div>
            )}
          </div>
        </PageCard>
      </div>
    </div>
  );
}
