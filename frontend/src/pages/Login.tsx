
import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  ShieldCheck,
  LockKeyhole,
  Activity,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const registered =
    new URLSearchParams(location.search).get("registered") === "true";

  const destination =
    (location.state as { from?: { pathname?: string } } | null)
      ?.from?.pathname || "/dashboard";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Enter your email address and password to continue.");
      return;
    }

    try {
      setIsSubmitting(true);

      await login({
        email: email.trim(),
        password,
      });

      navigate(destination, { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in. Please check your details and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-presentation">
        <Link to="/" className="auth-presentation-brand">
          <span className="auth-presentation-brand-icon">
            <ShieldCheck size={25} />
          </span>
          <span>CyberGuard NG</span>
        </Link>

        <div className="auth-presentation-content">
          <span className="auth-presentation-label">
            DIGITAL SECURITY, MADE ACCESSIBLE
          </span>

          <h1>
            Take control of
            <br />
            your digital
            <br />
            <span>security.</span>
          </h1>

          <p>
            Access practical security tools, assess potential threats
            and build safer digital habits with CyberGuard NG.
          </p>

          <div className="auth-presentation-points">
            <div>
              <span><ShieldCheck size={18} /></span>
              <div>
                <strong>Security assessments</strong>
                <small>Understand potential digital security risks.</small>
              </div>
            </div>

            <div>
              <span><LockKeyhole size={18} /></span>
              <div>
                <strong>Account protection</strong>
                <small>Make informed decisions about account security.</small>
              </div>
            </div>

            <div>
              <span><Activity size={18} /></span>
              <div>
                <strong>Security activity</strong>
                <small>Access your assessments from one workspace.</small>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-presentation-footer">
          <span>CYBERGUARD NG</span>
          <span>Making digital security more accessible.</span>
        </div>
      </section>

      <section className="auth-container">
        <Link to="/" className="auth-back">
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <div className="auth-card">
          <div className="auth-mobile-brand">
            <span className="auth-presentation-brand-icon">
              <ShieldCheck size={23} />
            </span>
            <span>CyberGuard NG</span>
          </div>

          <div className="auth-header">
            <span className="auth-form-eyebrow">
              SECURE ACCOUNT ACCESS
            </span>

            <h2>Welcome back</h2>

            <p>
              Sign in to access your CyberGuard security workspace.
            </p>
          </div>

          {registered && (
            <div className="auth-success">
              <CheckCircle2 size={18} />
              <span>
                Your account has been created. You can now sign in.
              </span>
            </div>
          )}

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email address</label>

              <div className="auth-field-icon">
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div className="form-group">
              <div className="auth-password-label">
                <label htmlFor="password">Password</label>
              </div>

              <div className="password-input-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                  disabled={isSubmitting}
                />

                <button
                  type="button"
                  className="password-visibility-toggle"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  disabled={isSubmitting}
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="auth-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle size={18} className="auth-spinner" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <ArrowLeft size={17} className="auth-submit-arrow" />
                </>
              )}
            </button>
          </form>

          <div className="auth-security-note">
            <LockKeyhole size={15} />
            <span>Your account access is protected.</span>
          </div>

          <div className="auth-switch">
            Don't have an account?{" "}
            <Link to="/register">Create an account</Link>
          </div>
        </div>

        <div className="auth-mobile-footer">
          <Activity size={15} />
          CyberGuard NG · Digital security for everyone
        </div>
      </section>
    </main>
  );
};

export default Login;
