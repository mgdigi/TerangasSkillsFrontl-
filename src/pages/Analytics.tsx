import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";

import {
  FileText,
  Users,
  AlertTriangle,
  UserCog,
} from "lucide-react";
import { useDashboardAnalytics, useDashboardStats } from "../hooks/useDashboard";

const COLORS = [
  "#16A34A",
  "#F97316",
  "#DC2626",
];

const COLORS_DEPT = [
  "#3B82F6",
  "#F59E0B",
  "#8B5CF6",
  "#EC4899",
  "#14B8A6",
  "#F43F5E",
];

export default function Analytics() {
  const { data: analytics, isLoading: analyticsLoading } = useDashboardAnalytics();
  const { data: stats, isLoading: statsLoading } = useDashboardStats();

  const activityData = analytics?.monthlyActivity || [];
  const statusData = analytics?.requestsByStatus || [];
  const departmentBreakdown = analytics?.departmentBreakdown || [];

  return (
    <div>
      <PageHeader
        title="Centre d'analyse"
        subtitle="Pilotage et suivi des performances administratives"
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
          title="Demandes" 
          value={statsLoading ? "..." : stats?.administrativeRequests?.total || 0} 
          trend="Au total" 
          icon={FileText} 
        />

        <StatCard 
          title="Citoyens" 
          value={statsLoading ? "..." : stats?.citizens?.total || 0} 
          trend="Inscrits" 
          icon={Users} 
        />

        <StatCard
          title="Réclamations"
          value={statsLoading ? "..." : stats?.complaints?.total || 0}
          trend="Ouvertes/Résolues"
          icon={AlertTriangle}
        />

        <StatCard 
          title="Agents" 
          value={statsLoading ? "..." : stats?.agents?.total || 0} 
          trend="Actifs" 
          icon={UserCog} 
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            background: "#FFF",
            border: "1px solid #E2E8F0",
            borderRadius: "16px",
            padding: "20px",
            height: "420px",
          }}
        >
          <h3>Évolution des activités</h3>
          {analyticsLoading ? (
            <p>Chargement...</p>
          ) : (
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={activityData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" name="Demandes" dataKey="demandes" stroke="#F97316" strokeWidth={2} />
                <Line type="monotone" name="Réclamations" dataKey="reclamations" stroke="#16A34A" strokeWidth={2} />
                <Line type="monotone" name="Documents" dataKey="documentsIssued" stroke="#3B82F6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        <div
          style={{
            background: "#FFF",
            border: "1px solid #E2E8F0",
            borderRadius: "16px",
            padding: "20px",
            height: "420px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <h3>Répartition des statuts (Demandes)</h3>
          {analyticsLoading ? (
            <p>Chargement...</p>
          ) : (
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                  {statusData.map((_: any, index: number) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div
        style={{
          background: "#FFF",
          border: "1px solid #E2E8F0",
          borderRadius: "16px",
          padding: "20px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          {stats?.departments?.slice(0, 3).map((dept: any, index: number) => (
            <div
              key={dept.id}
              style={{
                background: "#F8FAFC",
                border: "1px solid #E2E8F0",
                borderRadius: "16px",
                padding: "20px",
              }}
            >
              <h4>{["🥇", "🥈", "🥉"][index] || "▪"} {dept.name}</h4>
              <p>{dept.agentsCount} agents | {dept.complaintsCount} réclamations</p>
            </div>
          ))}
        </div>
        
        <h3>Volume des demandes par Service (%)</h3>
        {analyticsLoading ? (
          <p>Chargement...</p>
        ) : (
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={departmentBreakdown}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="percentage" name="Pourcentage" fill="#3B82F6">
                {departmentBreakdown.map((_: any, index: number) => (
                   <Cell key={`cell-${index}`} fill={COLORS_DEPT[index % COLORS_DEPT.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
