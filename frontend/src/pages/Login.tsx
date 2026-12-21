
import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  ShieldCheck,
  LockKeyhole,
  Activity,
  ScanSearch,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const registered = new URLSearchParams(location.search).get("registered");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email address and password.");
      return;
    }

    setLoading(true);

    try {
      await login(email.trim(), password);
      const destination = (
        location.state as { from?: { pathname?: string } } | null
      )?.from?.pathname;

      navigate(destination || "/dashboard", { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in. Please check your details and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-presentation">
        <div>
          <Link to="/" className="auth-presentation-brand">
            <span className="auth-presentation-brand-icon">
              <ShieldCheck size={24} />
            </span>
            <span>CyberGuard <strong>NG</strong></span>
          </Link>

          <div className="auth-presentation-content">
            <div className="auth-presentation-mark">
              <ShieldCheck size={38} />
            </div>

            <p className="auth-presentation-label">YOUR DIGITAL SECURITY SPACE</p>

            <h2>Take control of your digital security.</h2>

            <p>
              Access practical security tools, assess potential risks and
              strengthen your protection with CyberGuard NG.
            </p>

            <div className="auth-presentation-points">
              <span><CheckCircle2 size={18} /> Accessible security assessment tools</span>
              <span><CheckCircle2 size={18} /> Practical cybersecurity insights</span>
              <span><CheckCircle2 size={18} /> One place to manage your security activity</span>
            </div>
          </div>
        </div>

        <div className="auth-presentation-footer">
          <span>CyberGuard NG</span>
          <span>Making digital security more accessible.</span>
        </div>
      </section>

      <section className="auth-container">
        <Link to="/" className="auth-back">
          <ArrowLeft size={17} />
          Back to home
        </Link>

        <div className="auth-card">
          <Link to="/" className="auth-mobile-brand">
            <ShieldCheck size={25} />
            <span>CyberGuard <strong>NG</strong></span>
          </Link>

          <div className="auth-header">
            <span className="auth-form-eyebrow">ACCOUNT ACCESS</span>
            <h1>Welcome back</h1>
            <p>Sign in to continue to your CyberGuard NG workspace.</p>
          </div>

          {registered && (
            <div className="auth-success" role="status">
              Your account has been created. You can now sign in.
            </div>
          )}

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <div className="password-input-wrapper">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? (
                <>
                  <LoaderCircle size={18} className="auth-spinner" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <LockKeyhole size={17} />
                </>
              )}
            </button>
          </form>

          <div className="auth-switch">
            Don't have an account? <Link to="/register">Create an account</Link>
          </div>

          <div className="auth-security-note">
            <ShieldCheck size={16} />
            Your account access is protected by CyberGuard NG.
          </div>
        </div>

        <div className="auth-mobile-footer">
          <Activity size={15} />
          Making digital security more accessible.
        </div>
      </section>
    </main>
  );
}

export default Login;
