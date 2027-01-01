
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowUpRight,
  Globe,
  KeyRound,
  MailWarning,
  Shield,
  ShieldCheck,
  RefreshCw,
  History,
  CheckCircle2,
  Clock3,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { getScanHistory } from "../lib/scans";
import { ApiError } from "../lib/api";
import type { ScanRecordResponse } from "../lib/types";
import "../styles/dashboard.css";

const Dashboard = () => {
  const { user } = useAuth();

  const [scans, setScans] = useState<ScanRecordResponse[]>([]);
  const [totalScans, setTotalScans] = useState(0);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [historyError, setHistoryError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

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
  }, [refreshKey]);

  const firstName = user?.full_name?.split(" ")[0] || "there";

  const tools = [
    {
      title: "Phishing Detection",
      description:
        "Analyse suspicious messages and identify phishing indicators.",
      icon: MailWarning,
      path: "/tools/phishing",
      available: false,
      category: "MESSAGE ANALYSIS",
    },
    {
      title: "URL Security Scanner",
      description:
        "Inspect website addresses for potentially malicious activity.",
      icon: Globe,
      path: "/tools/url-scanner",
      available: false,
      category: "WEB SECURITY",
    },
    {
      title: "Password Security",
      description:
        "Evaluate password strength, entropy and security weaknesses.",
      icon: KeyRound,
      path: "/tools/password",
      available: true,
      category: "ACCOUNT SECURITY",
    },
    {
      title: "IP Reputation",
      description:
        "Check IP addresses for reported malicious activity.",
      icon: Shield,
      path: "/tools/ip-reputation",
      available: false,
      category: "THREAT INTELLIGENCE",
    },
  ];

  const formatDate = (value: string) => {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "Date unavailable";
    }

    return date.toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const getStatusClass = (status: string) => {
    const normalized = status.toLowerCase();

    if (
      ["completed", "success", "successful"].includes(normalized)
    ) {
      return "scan-status scan-status-success";
    }

    if (["failed", "error"].includes(normalized)) {
      return "scan-status scan-status-failed";
    }

    return "scan-status scan-status-pending";
  };

  return (
    <div className="dashboard-overview">
      <section className="dashboard-welcome">
        <div className="dashboard-welcome-content">
          <span className="dashboard-welcome-label">
            YOUR SECURITY COMMAND CENTRE
          </span>

          <h2>Welcome back, {firstName}.</h2>

          <p>
            Take control of your digital security. Run assessments,
            review your activity and keep your accounts protected.
          </p>

          <Link
            to="/tools/password"
            className="dashboard-primary-action"
          >
            Explore password security
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="dashboard-welcome-art">
          <div className="welcome-art-ring welcome-art-ring-one" />
          <div className="welcome-art-ring welcome-art-ring-two" />

          <div className="welcome-art-shield">
            <ShieldCheck size={76} strokeWidth={1.25} />
          </div>

          <span className="welcome-art-dot welcome-art-dot-one" />
          <span className="welcome-art-dot welcome-art-dot-two" />
        </div>
      </section>

      <section className="dashboard-stats-grid">
        <article className="dashboard-stat-card">
          <div className="dashboard-stat-top">
            <span>Total scans</span>
            <span className="dashboard-stat-icon blue">
              <Activity size={19} />
            </span>
          </div>

          <strong>{historyLoading ? "—" : totalScans}</strong>
          <small>Recorded security assessments</small>
        </article>

        <article className="dashboard-stat-card">
          <div className="dashboard-stat-top">
            <span>Account status</span>
            <span className="dashboard-stat-icon green">
              <ShieldCheck size={19} />
            </span>
          </div>

          <strong>{user?.is_active ? "Active" : "Inactive"}</strong>

          <small>
            {user?.is_active
              ? "Your account is enabled"
              : "Your account is currently inactive"}
          </small>
        </article>

        <article className="dashboard-stat-card">
          <div className="dashboard-stat-top">
            <span>Email verification</span>
            <span className="dashboard-stat-icon violet">
              <CheckCircle2 size={19} />
            </span>
          </div>

          <strong>
            {user?.is_verified ? "Verified" : "Unverified"}
          </strong>

          <small>
            {user?.is_verified
              ? "Email verification completed"
              : "Email verification pending"}
          </small>
        </article>
      </section>

      <section className="dashboard-section" id="security-tools">
        <div className="dashboard-section-heading">
          <div>
            <span className="dashboard-eyebrow">
              SECURITY TOOLKIT
            </span>

            <h2>Explore your tools</h2>

            <p>
              Choose a security assessment to get started.
            </p>
          </div>

          <span className="dashboard-tool-count">04 TOOLS</span>
        </div>

        <div className="dashboard-tool-grid">
          {tools.map((tool) => {
            const Icon = tool.icon;

            const content = (
              <>
                <div className="dashboard-tool-card-top">
                  <div className="dashboard-tool-icon">
                    <Icon size={22} />
                  </div>

                  <span
                    className={
                      tool.available
                        ? "tool-state available"
                        : "tool-state upcoming"
                    }
                  >
                    {tool.available ? "AVAILABLE" : "COMING SOON"}
                  </span>
                </div>

                <span className="dashboard-tool-category">
                  {tool.category}
                </span>

                <div className="dashboard-tool-title">
                  <h3>{tool.title}</h3>
                  <ArrowUpRight size={18} />
                </div>

                <p>{tool.description}</p>
              </>
            );

            return tool.available ? (
              <Link
                to={tool.path}
                className="dashboard-tool-card"
                key={tool.title}
              >
                {content}
              </Link>
            ) : (
              <article
                className="dashboard-tool-card dashboard-tool-disabled"
                key={tool.title}
                aria-disabled="true"
              >
                {content}
              </article>
            );
          })}
        </div>
      </section>

      <section className="dashboard-history" id="scan-history">
        <div className="dashboard-history-heading">
          <div>
            <span className="dashboard-eyebrow">
              YOUR ACTIVITY
            </span>

            <h2>
              <History size={20} />
              Recent scan history
            </h2>

            <p>
              Your latest recorded security assessments.
            </p>
          </div>

          <button
            type="button"
            className="dashboard-refresh"
            onClick={() =>
              setRefreshKey((current) => current + 1)
            }
            disabled={historyLoading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {historyLoading ? (
          <div className="dashboard-history-message">
            <Clock3 size={22} />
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

            <span>
              Your completed security assessments will appear here.
            </span>

            <Link to="/tools/password">
              Run your first assessment
            </Link>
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
                    <td>
                      {scan.scan_type.replace(/_/g, " ")}
                    </td>

                    <td className="scan-target">
                      {scan.target}
                    </td>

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

      <footer className="dashboard-footer">
        <span>CyberGuard NG</span>
        <span>Security, made more accessible.</span>
      </footer>
    </div>
  );
};

export default Dashboard;
