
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
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "../styles/dashboard.css";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const tools = [
    {
      title: "Phishing Detection",
      description: "Analyse suspicious messages and identify potential phishing indicators.",
      icon: MailWarning,
      status: "Available",
      path: "/tools/phishing",
    },
    {
      title: "URL Security Scanner",
      description: "Check website addresses for potentially malicious activity.",
      icon: Globe,
      status: "Available",
      path: "/tools/url-scanner",
    },
    {
      title: "Password Security",
      description: "Evaluate password strength and identify security weaknesses.",
      icon: KeyRound,
      status: "Available",
      path: "/tools/password",
    },
    {
      title: "IP Reputation",
      description: "Check IP addresses for reported malicious activity.",
      icon: Shield,
      status: "Available",
      path: "/tools/ip-reputation",
    },
  ];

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
            <span className="dashboard-welcome-label">
              CYBERGUARD NG
            </span>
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
                      {tool.status}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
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
