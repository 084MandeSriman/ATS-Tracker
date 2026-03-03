import { NavLink } from "react-router-dom";
import React from "react";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  UserCheck,
  GitBranch,
  Calendar,
  Building2,
  UserPlus,
  Gift,
  FileText,
  BarChart3,
  Settings
} from "lucide-react";

export default function Sidebar() {
  const menuItems = [
    { path: "/", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/requisition", icon: Users, label: "Requisition" },
    { path: "/jobs", icon: Briefcase, label: "Jobs" },
    { path: "/candidates", icon: UserCheck, label: "Candidates" },
    { path: "/pipeline", icon: GitBranch, label: "Pipeline" },
    { path: "/interviews", icon: Calendar, label: "Interviews" },
    { path: "/clients", icon: Building2, label: "Clients" },
    { path: "/referrals", icon: UserPlus, label: "Referrals" },
    { path: "/offers", icon: Gift, label: "Offers" },
    { path: "/preboarding", icon: FileText, label: "Preboarding" },
    { path: "/reports", icon: BarChart3, label: "Reports" },
    { path: "/settings", icon: Settings, label: "Settings" }
  ];

  return (
    <div
      style={{
        width: "260px",
        background: "#0f172a", // darker, more modern
        color: "#e2e8f0",
        height: "100vh",
        padding: "24px 12px",
        display: "flex",
        flexDirection: "column",
        boxShadow: "2px 0 8px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        overflowY: "auto"
      }}
    >
      {/* Logo / Title */}
      <div style={{ marginBottom: "32px", padding: "0 12px" }}>
        <h2 style={{ color: "white", fontSize: "1.5rem", margin: 0 }}>
          🚀 Galacticos ATS
        </h2>
      </div>

      {/* Navigation Menu */}
      <nav style={{ flex: 1 }}>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.path} style={{ marginBottom: "4px" }}>
                <NavLink
                  to={item.path}
                  style={({ isActive }) => ({
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    textDecoration: "none",
                    color: isActive ? "white" : "#94a3b8",
                    backgroundColor: isActive ? "#2563eb" : "transparent",
                    transition: "all 0.2s",
                    fontSize: "0.95rem",
                    fontWeight: isActive ? "500" : "400"
                  })}
                  onMouseEnter={(e) => {
                    if (!e.currentTarget.classList.contains("active")) {
                      e.currentTarget.style.backgroundColor = "#1e293b";
                      e.currentTarget.style.color = "white";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!e.currentTarget.classList.contains("active")) {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "#94a3b8";
                    }
                  }}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Optional footer or user info */}
      <div
        style={{
          borderTop: "1px solid #334155",
          marginTop: "20px",
          paddingTop: "20px",
          paddingLeft: "12px",
          fontSize: "0.85rem",
          color: "#64748b"
        }}
      >
        <p>Galactioc</p>
      </div>
    </div>
  );
}