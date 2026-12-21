
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowUpRight,
  Globe,
  KeyRound,
  LogOut,
  MailWarning,
  Shield,
  ShieldCheck,
  UserRound,
  RefreshCw,
  History,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { getScanHistory } from "../lib/scans";
import { ApiError } from "../lib/api";
import type { ScanRecordResponse } from "../lib/types";
import "../styles/dashboard.css";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [scans, setScans] = useState<ScanRecordResponse[]>([]);
  const [totalScans, setTotalScans] = useState(0);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [historyError, setHistoryError] = useState("");

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  useEffect(() => {
    const controller = new AbortController();

    async function loadHistory() {
      try {
        setHistoryLoading(true);
        setHistoryError("");

        const response = await getScanHistory(
          1,
          10,
          controller.signal
        );

        setScans(response.items);
        setTotalScans(response.total);
      } catch (error) {
        if (controller.signal.aborted) return;

        setHistoryError(
          error instanceof ApiError
            ? error.message
            : "Unable to load scan history."
        );
      } finally {
        if (!controller.signal.aborted) {
          setHistoryLoading(false);
        }
      }
    }

    void loadHistory();

    return () => controller.abort();
  }, []);

  const tools = [
    {
      title: "Phishing Detection",
      description: "Analyse suspicious messages and identify potential phishing indicators.",
      icon: MailWarning,
      path: "/tools/phishing",
    },
    {
      title: "URL Security Scanner",
      description: "Check website addresses for potentially malicious activity.",
      icon: Globe,
      path: "/tools/url-scanner",
    },
    {
      title: "Password Security",
      description: "Evaluate password strength and identify security weaknesses.",
      icon: KeyRound,
      path: "/tools/password",
    },
    {
      title: "IP Reputation",
      description: "Check IP addresses for reported malicious activity.",
      icon: Shield,
      path: "/tools/ip-reputation",
    },
  ];

  const formatDate = (value: string) => {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "Date unavailable";

    return date.toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const getStatusClass = (status: string) => {
    const normalized = status.toLowerCase();

    if (["completed", "success", "successful"].includes(normalized)) {
      return "scan-status scan-status-success";
    }

    if (["failed", "error"].includes(normalized)) {
      return "scan-status scan-status-failed";
    }

    return "scan-status scan-status-pending";
  };

  return (
    <main className="dashboard-page">
      <aside className="dashboard-sidebar">
        <Link to="/" className="dashboard-brand">
          <ShieldCheck size={28} />
          <span>CyberGuard NG</span>
        </Link>

        <div className="dashboard-nav-label">WORKSPACE</div>

        <nav className="dashboard-nav">
          <Link to="/dashboard" className="dashboard-nav-link active">
            <Activity size={19} />
            <span>Overview</span>
          </Link>
        </nav>

        <div className="dashboard-sidebar-bottom">
          <button onClick={handleLogout} className="dashboard-logout">
            <LogOut size={19} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-topbar">
          <div>
            <span className="dashboard-eyebrow">SECURITY WORKSPACE</span>
            <h1>Dashboard</h1>
          </div>

          <div className="dashboard-user">
            <div className="dashboard-avatar">
              <UserRound size={19} />
            </div>
            <div>
              <strong>{user?.full_name || "User"}</strong>
              <span>{user?.role || "Member"}</span>
            </div>
          </div>
        </header>

        <section className="dashboard-welcome">
          <div>
            <span className="dashboard-welcome-label">CYBERGUARD NG</span>
            <h2>Welcome back, {user?.full_name?.split(" ")[0] || "User"}.</h2>
            <p>
              Your security workspace is ready. Choose a tool to begin
              assessing your digital security.
            </p>
          </div>
          <ShieldCheck size={78} strokeWidth={1.2} />
        </section>

        <section className="dashboard-section">
          <div className="dashboard-section-heading">
            <div>
              <span className="dashboard-eyebrow">SECURITY TOOLKIT</span>
              <h2>Your security tools</h2>
            </div>
          </div>

          <div className="dashboard-tool-grid">
            {tools.map((tool) => {
              const Icon = tool.icon;

              return (
                <Link
                  to={tool.path}
                  className="dashboard-tool-card"
                  key={tool.title}
                >
                  <div className="dashboard-tool-icon">
                    <Icon size={22} />
                  </div>

                  <div className="dashboard-tool-content">
                    <div className="dashboard-tool-title">
                      <h3>{tool.title}</h3>
                      <ArrowUpRight size={18} />
                    </div>
                    <p>{tool.description}</p>
                    <span className="dashboard-tool-status">
                      <span />
                      Backend endpoint available
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="dashboard-history">
          <div className="dashboard-history-heading">
            <div>
              <span className="dashboard-eyebrow">ACTIVITY</span>
              <h2><History size={20} /> Recent scan history</h2>
              <p>{totalScans} recorded scans</p>
            </div>
            <button
              className="dashboard-refresh"
              onClick={() => window.location.reload()}
              aria-label="Refresh dashboard"
            >
              <RefreshCw size={17} />
              Refresh
            </button>
          </div>

          {historyLoading ? (
            <div className="dashboard-history-message">
              Loading your scan history...
            </div>
          ) : historyError ? (
            <div className="dashboard-history-message dashboard-history-error">
              {historyError}
            </div>
          ) : scans.length === 0 ? (
            <div className="dashboard-history-message">
              <ShieldCheck size={30} />
              <strong>No scans yet</strong>
              <span>Your completed security scans will appear here.</span>
            </div>
          ) : (
            <div className="dashboard-history-table-wrap">
              <table className="dashboard-history-table">
                <thead>
                  <tr>
                    <th>Scan type</th>
                    <th>Target</th>
                    <th>Status</th>
                    <th>Risk level</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {scans.map((scan) => (
                    <tr key={scan.id}>
                      <td>{scan.scan_type.replace(/_/g, " ")}</td>
                      <td className="scan-target">{scan.target}</td>
                      <td>
                        <span className={getStatusClass(scan.status)}>
                          {scan.status}
                        </span>
                      </td>
                      <td>{scan.risk_level || "Not assessed"}</td>
                      <td>{formatDate(scan.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="dashboard-account">
          <div className="dashboard-account-heading">
            <UserRound size={20} />
            <h2>Account information</h2>
          </div>

          <div className="dashboard-account-grid">
            <div>
              <span>Full name</span>
              <strong>{user?.full_name || "—"}</strong>
            </div>
            <div>
              <span>Email address</span>
              <strong>{user?.email || "—"}</strong>
            </div>
            <div>
              <span>Account role</span>
              <strong>{user?.role || "—"}</strong>
            </div>
            <div>
              <span>Account status</span>
              <strong>{user?.is_active ? "Active" : "Inactive"}</strong>
            </div>
            <div>
              <span>Email verification</span>
              <strong>{user?.is_verified ? "Verified" : "Not verified"}</strong>
            </div>
          </div>
        </section>

        <footer className="dashboard-footer">
          CyberGuard NG · Your digital security workspace
        </footer>
      </section>
    </main>
  );
};

export default Dashboard;
