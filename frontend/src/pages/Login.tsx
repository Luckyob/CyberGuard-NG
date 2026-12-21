import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      setMessage("Enter your email address and password to continue.");
      return;
    }

    setMessage(
      "The login form is ready. Backend authentication will be connected in the next integration stage."
    );
  };

  return (
    <main className="auth-page">
      <div className="auth-background-glow" />

      <div className="auth-topbar">
        <Link to="/" className="brand">
          <span className="brand-icon">
            <ShieldCheck size={23} strokeWidth={2.2} />
          </span>
          <span className="brand-name">
            CyberGuard<span> NG</span>
          </span>
        </Link>

        <Link to="/" className="auth-back-link">
          <ArrowLeft size={15} />
          Back to home
        </Link>
      </div>

      <section className="auth-card">
        <div className="auth-card-heading">
          <div className="auth-symbol">
            <LockKeyhole size={23} />
          </div>

          <span className="auth-eyebrow">SECURE ACCESS</span>
          <h1>Welcome back.</h1>
          <p>
            Sign in to access your CyberGuard NG security workspace.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="login-email">Email address</label>

            <div className="auth-input-wrapper">
              <Mail size={17} />
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage("");
                }}
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <div className="auth-label-row">
              <label htmlFor="login-password">Password</label>
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <div className="auth-input-wrapper">
              <LockKeyhole size={17} />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setMessage("");
                }}
                required
              />

              <button
                type="button"
                className="password-visibility"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {message && (
            <div className="auth-message" role="status">
              {message}
            </div>
          )}

          <button type="submit" className="button button-primary auth-submit">
            Sign in
            <ArrowRight size={17} />
          </button>
        </form>

        <div className="auth-switch">
          <span>Don't have an account?</span>
          <Link to="/register">Create an account</Link>
        </div>

        <div className="auth-security-note">
          <ShieldCheck size={16} />
          <span>Your security is important to us.</span>
        </div>
      </section>

      <p className="auth-footer-text">
        © {new Date().getFullYear()} CyberGuard NG. All rights reserved.
      </p>
    </main>
  );
};

export default Login;
