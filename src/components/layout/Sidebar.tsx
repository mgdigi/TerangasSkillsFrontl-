import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  FileText,
  Building2,
  AlertTriangle,
  FolderOpen,
  BarChart3,
  Users,
  UserCog,
  Settings,
  LogOut,
} from "lucide-react";

const menuItems = [
  {
    label: "Tableau de bord",
    path: "/admin/dashboard",
    icon: <LayoutDashboard size={20} />,
  },
  {
    label: "État Civil",
    path: "/admin/state-civil",
    icon: <FileText size={20} />,
  },
  {
    label: "Urbanisme",
    path: "/admin/urbanisme",
    icon: <Building2 size={20} />,
  },
  {
    label: "Voirie",
    path: "/admin/voirie",
    icon: <AlertTriangle size={20} />,
  },
  {
    label: "Projets d'investissement",
    path: "/admin/projets-investissement",
    icon: <Building2 size={20} />,
  },
  {
    label: "Réclamations",
    path: "/admin/complaints",
    icon: <AlertTriangle size={20} />,
  },
  {
    label: "Documents perdus",
    path: "/admin/lost-documents",
    icon: <FolderOpen size={20} />,
  },
  {
    label: "Services",
    path: "/admin/services",
    icon: <Building2 size={20} />,
  },
  {
    label: "Citoyens",
    path: "/admin/users",
    icon: <Users size={20} />,
  },
  {
    label: "Agents",
    path: "/admin/agents",
    icon: <UserCog size={20} />,
  },
  {
    label: "Statistiques",
    path: "/admin/analytics",
    icon: <BarChart3 size={20} />,
  },
  {
    label: "Paramètres",
    path: "/admin/settings",
    icon: <Settings size={20} />,
  },
];

export default function Sidebar() {
  const navigate = useNavigate();
  let user: any = {};
  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch (e) {}

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside
      style={{
        width: "280px",
        height: "100vh",
        position: "sticky",
        top: 0,
        background: "#FFFFFF",
        borderRight: "1px solid #E5E7EB",
        display: "flex",
        flexDirection: "column",
        padding: "24px 18px",
        boxSizing: "border-box",
      }}
    >
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "14px",
              background: "#F97316",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
            }}
          >
            T
          </div>

          <div>
            <h2
              style={{
                margin: 0,
                color: "#1F2937",
                fontSize: "24px",
                fontWeight: 800,
              }}
            >
              CIVILINK
            </h2>

            <p
              style={{
                margin: 0,
                color: "#6B7280",
                fontSize: "12px",
              }}
            >
              Administration territoriale
            </p>
          </div>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          marginTop: "32px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          overflowY: "auto",
        }}
      >
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              display: "flex",
              alignItems: "center",
              gap: "14px",
              padding: "14px 16px",
              borderRadius: "14px",
              textDecoration: "none",
              color: isActive ? "#F97316" : "#6B7280",
              background: isActive ? "#FFF7ED" : "transparent",
              fontWeight: isActive ? 600 : 500,
            })}
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </div>

      <div
        style={{
          borderTop: "1px solid #E5E7EB",
          paddingTop: "20px",
          marginTop: "10px",
        }}
      >
        <div
          style={{
            background: "#F8FAFC",
            borderRadius: "16px",
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <div>
            <div
              style={{
                color: "#1F2937",
                fontWeight: 700,
              }}
            >
              {user.firstName ? `${user.firstName} ${user.lastName}` : "Utilisateur"}
            </div>

            <div
              style={{
                color: "#6B7280",
                fontSize: "12px",
              }}
            >
              {user.role === "ADMIN" || user.role === "SUPER_ADMIN" ? "Administrateur" : "Agent"}
            </div>
          </div>

          <button
            onClick={handleLogout}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              width: "100%",
              padding: "10px",
              borderRadius: "10px",
              border: "1px solid #FEE2E2",
              background: "#FEF2F2",
              color: "#DC2626",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "14px",
            }}
          >
            <LogOut size={16} />
            Déconnexion
          </button>
        </div>
      </div>
    </aside>
  );
}
