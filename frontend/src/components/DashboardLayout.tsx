
import { useState } from "react";
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  UserRound,
  Wrench,
  X,
} from "lucide-react";
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import "../styles/dashboard.css";

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const navigation = [
    {
      label: "Overview",
      path: "/dashboard",
      icon: LayoutDashboard,
      end: true,
    },
    {
      label: "Security Tools",
      path: "/dashboard/tools",
      icon: Wrench,
      end: false,
    },
    {
      label: "Scan History",
      path: "/dashboard/history",
      icon: Activity,
      end: false,
    },
    {
      label: "My Account",
      path: "/dashboard/account",
      icon: UserRound,
      end: false,
    },
  ];

  const pageTitle =
    location.pathname === "/dashboard"
      ? "Overview"
      : location.pathname === "/dashboard/tools"
      ? "Security Tools"
      : location.pathname === "/dashboard/history"
      ? "Scan History"
      : location.pathname === "/dashboard/account"
      ? "My Account"
      : location.pathname === "/tools/password"
      ? "Password Security"
      : "Dashboard";

  return (
    <div
      className={`cg-dashboard-shell ${
        collapsed ? "sidebar-collapsed" : ""
      } ${mobileOpen ? "mobile-sidebar-open" : ""}`}
    >
      {mobileOpen && (
        <button
          className="cg-sidebar-overlay"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className="cg-sidebar">
        <div className="cg-sidebar-brand-row">
          <NavLink to="/" className="cg-sidebar-brand">
            <span className="cg-brand-icon">
              <ShieldCheck size={23} />
            </span>

            <span className="cg-brand-copy">
              <strong>CyberGuard</strong>
              <small>NG SECURITY PLATFORM</small>
            </span>
          </NavLink>

          <button
            className="cg-mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={19} />
          </button>
        </div>

        <div className="cg-sidebar-label">WORKSPACE</div>

        <nav className="cg-sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                title={collapsed ? item.label : undefined}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `cg-sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="cg-sidebar-bottom">
          <div className="cg-sidebar-security-note">
            <ShieldCheck size={19} />
            <div>
              <strong>Stay protected</strong>
              <span>Make security part of your routine.</span>
            </div>
          </div>

          <button
            className="cg-sidebar-logout"
            onClick={handleLogout}
            title={collapsed ? "Sign out" : undefined}
          >
            <LogOut size={18} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      <main className="cg-dashboard-main">
        <header className="cg-dashboard-header">
          <div className="cg-header-left">
            <button
              className="cg-sidebar-toggle"
              onClick={() => {
                if (window.innerWidth <= 760) {
                  setMobileOpen((open) => !open);
                } else {
                  setCollapsed((value) => !value);
                }
              }}
              aria-label="Toggle sidebar"
              title="Toggle sidebar"
            >
              {collapsed ? (
                <ChevronRight size={20} />
              ) : (
                <ChevronLeft size={20} />
              )}
              <Menu className="cg-mobile-menu-icon" size={20} />
            </button>

            <div className="cg-header-heading">
              <span>SECURITY WORKSPACE</span>
              <h1>{pageTitle}</h1>
            </div>
          </div>

          <div className="cg-header-account">
            <button
              className="cg-profile-trigger"
              onClick={() => setProfileOpen((open) => !open)}
              aria-expanded={profileOpen}
            >
              <span className="cg-profile-avatar">
                <UserRound size={19} />
              </span>

              <span className="cg-profile-name">
                {user?.full_name || "Account"}
              </span>

              <ChevronRight
                size={16}
                className={profileOpen ? "cg-profile-chevron open" : "cg-profile-chevron"}
              />
            </button>

            {profileOpen && (
              <div className="cg-profile-menu">
                <div className="cg-profile-menu-heading">
                  <strong>{user?.full_name || "Account"}</strong>
                  <span>{user?.email || ""}</span>
                </div>

                <NavLink
                  to="/dashboard/account"
                  onClick={() => setProfileOpen(false)}
                >
                  <UserRound size={16} />
                  My Account
                </NavLink>

                <button onClick={handleLogout}>
                  <LogOut size={16} />
                  Sign out
                </button>
              </div>
            )}
          </div>
        </header>

        <div className="cg-dashboard-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
