import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  Calendar,
  MessageSquare,
  BarChart3,
  User,
  Plus,
  Search,
  ChevronRight,
  LogOut,
  Settings,
  HelpCircle,
  Briefcase,
  Users,
  UserPlus,
  X,
  CheckCircle,
  Clock,
  AlertCircle
} from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);

  // Refs for detecting outside clicks
  const searchRef = useRef(null);
  const notificationsRef = useRef(null);
  const calendarRef = useRef(null);
  const messagesRef = useRef(null);
  const analyticsRef = useRef(null);
  const profileRef = useRef(null);
  const quickAddRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchDropdown(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setShowCalendar(false);
      }
      if (messagesRef.current && !messagesRef.current.contains(event.target)) {
        setShowMessages(false);
      }
      if (analyticsRef.current && !analyticsRef.current.contains(event.target)) {
        setShowAnalytics(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
      if (quickAddRef.current && !quickAddRef.current.contains(event.target)) {
        setShowQuickAdd(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handlers
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setShowSearchDropdown(false);
    }
  };

  const handleQuickAdd = (option) => {
    console.log("Quick add:", option);
    setShowQuickAdd(false);
    switch (option) {
      case "candidate":
        navigate("/candidates/new");
        break;
      case "job":
        navigate("/jobs/new");
        break;
      case "client":
        navigate("/clients/new");
        break;
      default:
        break;
    }
  };

  const handleNotificationClick = (id) => {
    console.log("Notification clicked:", id);
    setShowNotifications(false);
    // e.g., navigate to notification detail
  };

  const handleMessageClick = (id) => {
    console.log("Message clicked:", id);
    setShowMessages(false);
    // e.g., navigate to conversation
  };

  const handleCalendarEventClick = (event) => {
    console.log("Event clicked:", event);
    setShowCalendar(false);
    // e.g., navigate to event detail
  };

  const handleAnalyticsClick = (section) => {
    console.log("Analytics section:", section);
    setShowAnalytics(false);
    navigate(`/analytics/${section}`);
  };

  const handleProfileMenuClick = (action) => {
    console.log("Profile action:", action);
    setShowProfileMenu(false);
    if (action === "logout") {
      // Handle logout (clear tokens, etc.)
      navigate("/login");
    } else {
      navigate(`/${action}`);
    }
  };

  // Mock data
  const notifications = [
    { id: 1, type: "success", message: "Candidate John applied for Frontend role", time: "5m ago", read: false },
    { id: 2, type: "info", message: "Interview scheduled with Jane at 3pm", time: "1h ago", read: false },
    { id: 3, type: "warning", message: "Offer pending approval for Senior Dev", time: "2h ago", read: true }
  ];

  const upcomingEvents = [
    { id: 1, title: "Interview: John Doe", time: "2:00 PM - 3:00 PM", date: "Today" },
    { id: 2, title: "Team Meeting", time: "4:00 PM - 5:00 PM", date: "Today" },
    { id: 3, title: "Client Call: Acme Corp", time: "10:00 AM", date: "Tomorrow" }
  ];

  const recentMessages = [
    { id: 1, sender: "Hiring Manager", preview: "Can you review the candidate profile?", time: "10m", unread: true },
    { id: 2, sender: "Recruiter Team", preview: "New job requisition opened", time: "1h", unread: false }
  ];

  const quickAddOptions = [
    { id: "candidate", icon: UserPlus, label: "Add Candidate" },
    { id: "job", icon: Briefcase, label: "Add Job" },
    { id: "client", icon: Users, label: "Add Client" }
  ];

  return (
    <div
      style={{
        height: "70px",
        background: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 25px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        position: "relative",
        zIndex: 1000
      }}
    >
      {/* LEFT SECTION - Search with dropdown */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }} ref={searchRef}>
        <form onSubmit={handleSearchSubmit} style={{ position: "relative" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#f1f5f9",
              padding: "8px 12px",
              borderRadius: "8px",
              width: "300px"
            }}
          >
            <Search size={18} color="#64748b" />
            <input
              type="text"
              placeholder="Search candidates, jobs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowSearchDropdown(true)}
              style={{
                border: "none",
                background: "transparent",
                outline: "none",
                marginLeft: "8px",
                width: "100%",
                fontSize: "14px"
              }}
            />
          </div>
          {showSearchDropdown && (
            <div
              style={{
                position: "absolute",
                top: "45px",
                left: 0,
                width: "100%",
                background: "white",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                padding: "8px 0",
                zIndex: 1001
              }}
            >
              <div style={{ padding: "8px 12px", color: "#64748b", fontSize: "12px" }}>Recent searches</div>
              <div style={{ padding: "8px 12px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
                <Search size={14} /> <span>Frontend developer</span>
              </div>
              <div style={{ padding: "8px 12px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
                <Search size={14} /> <span>John Doe</span>
              </div>
              <div style={{ borderTop: "1px solid #e2e8f0", margin: "4px 0" }} />
              <div style={{ padding: "8px 12px", cursor: "pointer", color: "#2563eb" }} onMouseDown={handleSearchSubmit}>
                Search for "{searchQuery}"
              </div>
            </div>
          )}
        </form>
      </div>

      {/* RIGHT SECTION */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px", position: "relative" }}>
        {/* Quick Add Button with dropdown */}
        <div ref={quickAddRef} style={{ position: "relative" }}>
          <button
            onClick={() => setShowQuickAdd(!showQuickAdd)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              background: "#2563eb",
              color: "white",
              border: "none",
              padding: "8px 14px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: 500
            }}
          >
            <Plus size={16} />
            Quick Add
          </button>
          {showQuickAdd && (
            <DropdownPanel title="Quick Add" align="right" onClose={() => setShowQuickAdd(false)}>
              {quickAddOptions.map(option => {
                const Icon = option.icon;
                return (
                  <DropdownItem key={option.id} onClick={() => handleQuickAdd(option.id)}>
                    <Icon size={16} /> {option.label}
                  </DropdownItem>
                );
              })}
            </DropdownPanel>
          )}
        </div>

        {/* Notifications */}
        <div ref={notificationsRef} style={{ position: "relative" }}>
          <Bell
            size={20}
            style={{ cursor: "pointer" }}
            onClick={() => setShowNotifications(!showNotifications)}
          />
          {showNotifications && (
            <DropdownPanel title="Notifications" align="right" onClose={() => setShowNotifications(false)}>
              {notifications.map(n => (
                <DropdownItem
                  key={n.id}
                  onClick={() => handleNotificationClick(n.id)}
                  icon={n.type === "success" ? CheckCircle : n.type === "warning" ? AlertCircle : Clock}
                  iconColor={n.type === "success" ? "#10b981" : n.type === "warning" ? "#f59e0b" : "#3b82f6"}
                >
                  <div style={{ fontWeight: n.read ? "normal" : "600" }}>{n.message}</div>
                  <div style={{ fontSize: "12px", color: "#64748b" }}>{n.time}</div>
                </DropdownItem>
              ))}
              <DropdownFooter onClick={() => navigate("/notifications")}>
                View all notifications
              </DropdownFooter>
            </DropdownPanel>
          )}
        </div>

        {/* Calendar */}
        <div ref={calendarRef} style={{ position: "relative" }}>
          <Calendar
            size={20}
            style={{ cursor: "pointer" }}
            onClick={() => setShowCalendar(!showCalendar)}
          />
          {showCalendar && (
            <DropdownPanel title="Upcoming Events" align="right" onClose={() => setShowCalendar(false)}>
              {upcomingEvents.map(event => (
                <DropdownItem key={event.id} onClick={() => handleCalendarEventClick(event)}>
                  <div style={{ fontWeight: "500" }}>{event.title}</div>
                  <div style={{ fontSize: "12px", color: "#64748b" }}>{event.date} • {event.time}</div>
                </DropdownItem>
              ))}
              <DropdownFooter onClick={() => navigate("/calendar")}>
                Go to Calendar
              </DropdownFooter>
            </DropdownPanel>
          )}
        </div>

        {/* Messages */}
        <div ref={messagesRef} style={{ position: "relative" }}>
          <MessageSquare
            size={20}
            style={{ cursor: "pointer" }}
            onClick={() => setShowMessages(!showMessages)}
          />
          {showMessages && (
            <DropdownPanel title="Messages" align="right" onClose={() => setShowMessages(false)}>
              {recentMessages.map(m => (
                <DropdownItem key={m.id} onClick={() => handleMessageClick(m.id)}>
                  <div style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
                    <span style={{ fontWeight: m.unread ? "600" : "normal" }}>{m.sender}</span>
                    <span style={{ fontSize: "12px", color: "#64748b" }}>{m.time}</span>
                  </div>
                  <div style={{ fontSize: "13px", color: "#475569", marginTop: "2px" }}>{m.preview}</div>
                </DropdownItem>
              ))}
              <DropdownFooter onClick={() => navigate("/messages")}>
                View all messages
              </DropdownFooter>
            </DropdownPanel>
          )}
        </div>

        {/* Analytics */}
        <div ref={analyticsRef} style={{ position: "relative" }}>
          <BarChart3
            size={20}
            style={{ cursor: "pointer" }}
            onClick={() => setShowAnalytics(!showAnalytics)}
          />
          {showAnalytics && (
            <DropdownPanel title="Analytics" align="right" onClose={() => setShowAnalytics(false)}>
              <DropdownItem onClick={() => handleAnalyticsClick("hiring")}>
                Hiring Funnel
              </DropdownItem>
              <DropdownItem onClick={() => handleAnalyticsClick("sources")}>
                Candidate Sources
              </DropdownItem>
              <DropdownItem onClick={() => handleAnalyticsClick("time-to-hire")}>
                Time to Hire
              </DropdownItem>
              <DropdownFooter onClick={() => navigate("/analytics")}>
                Full Analytics Dashboard
              </DropdownFooter>
            </DropdownPanel>
          )}
        </div>

        {/* Profile */}
        <div ref={profileRef} style={{ position: "relative" }}>
          <User
            size={20}
            style={{ cursor: "pointer" }}
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          />
          {showProfileMenu && (
            <DropdownPanel title="Account" align="right" onClose={() => setShowProfileMenu(false)}>
              <DropdownItem onClick={() => handleProfileMenuClick("profile")}>
                <User size={16} /> Your Profile
              </DropdownItem>
              <DropdownItem onClick={() => handleProfileMenuClick("settings")}>
                <Settings size={16} /> Settings
              </DropdownItem>
              <DropdownItem onClick={() => handleProfileMenuClick("help")}>
                <HelpCircle size={16} /> Help & Support
              </DropdownItem>
              <div style={{ borderTop: "1px solid #e2e8f0", margin: "8px 0" }} />
              <DropdownItem onClick={() => handleProfileMenuClick("logout")}>
                <LogOut size={16} /> Logout
              </DropdownItem>
            </DropdownPanel>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- Reusable Dropdown Components ----------
const DropdownPanel = ({ title, children, onClose, align = "right" }) => {
  return createPortal(
    <div
      style={{
        position: "absolute",
        top: "45px",
        right: align === "right" ? 0 : "auto",
        left: align === "left" ? 0 : "auto",
        width: "280px",
        background: "white",
        borderRadius: "8px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        zIndex: 1001,
        overflow: "hidden"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", borderBottom: "1px solid #e2e8f0" }}>
        <span style={{ fontWeight: "600", color: "#1e293b" }}>{title}</span>
        <X size={16} style={{ cursor: "pointer", color: "#64748b" }} onClick={onClose} />
      </div>
      <div style={{ maxHeight: "300px", overflowY: "auto" }}>
        {children}
      </div>
    </div>,
    document.body
  );
};

const DropdownItem = ({ children, onClick, icon: Icon, iconColor }) => {
  return (
    <div
      onClick={onClick}
      style={{
        padding: "10px 16px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        fontSize: "14px",
        color: "#1e293b",
        borderBottom: "1px solid #f1f5f9",
        transition: "background 0.2s"
      }}
      onMouseEnter={(e) => e.currentTarget.style.background = "#f8fafc"}
      onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
    >
      {Icon && <Icon size={16} color={iconColor || "#64748b"} />}
      <div style={{ flex: 1 }}>{children}</div>
      <ChevronRight size={14} color="#94a3b8" />
    </div>
  );
};

const DropdownFooter = ({ children, onClick }) => (
  <div
    onClick={onClick}
    style={{
      padding: "12px 16px",
      textAlign: "center",
      borderTop: "1px solid #e2e8f0",
      cursor: "pointer",
      color: "#2563eb",
      fontSize: "14px",
      fontWeight: 500,
      background: "#f8fafc"
    }}
  >
    {children}
  </div>
);