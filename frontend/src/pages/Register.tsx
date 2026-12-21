
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  ShieldCheck,
  LockKeyhole,
  CheckCircle2,
  LoaderCircle,
  UserRound,
  Mail,
} from "lucide-react";
import { registerUser } from "../lib/auth";

function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (fullName.trim().length < 2 || fullName.trim().length > 150) {
      setError("Your name must be between 2 and 150 characters.");
      return;
    }

    if (password.length < 12 || password.length > 128) {
      setError("Your password must be between 12 and 128 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    if (!acceptedTerms) {
      setError("Please confirm that you agree to the terms before continuing.");
      return;
    }

    setLoading(true);

    try {
      await registerUser({
        full_name: fullName.trim(),
        email: email.trim(),
        password,
      });

      navigate("/login?registered=true", { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to create your account. Please try again."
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

            <p className="auth-presentation-label">START WITH STRONGER SECURITY</p>

            <h2>Build better habits for a safer digital life.</h2>

            <p>
              Create your account to access useful cybersecurity tools,
              understand digital risks and make more informed security decisions.
            </p>

            <div className="auth-presentation-points">
              <span><CheckCircle2 size={18} /> Access your personal security workspace</span>
              <span><CheckCircle2 size={18} /> Explore practical security assessments</span>
              <span><CheckCircle2 size={18} /> Keep track of your security activity</span>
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
            <span className="auth-form-eyebrow">CREATE YOUR ACCOUNT</span>
            <h1>Get started</h1>
            <p>Set up your account to access your security workspace.</p>
          </div>

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="register-name">Full name</label>
              <div className="auth-field-icon">
                <UserRound size={18} />
                <input
                  id="register-name"
                  type="text"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  minLength={2}
                  maxLength={150}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="register-email">Email address</label>
              <div className="auth-field-icon">
                <Mail size={18} />
                <input
                  id="register-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="register-password">Password</label>
              <div className="password-input-wrapper">
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  minLength={12}
                  maxLength={128}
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
              <span className="auth-field-hint">
                Use between 12 and 128 characters.
              </span>
            </div>

            <div className="form-group">
              <label htmlFor="register-confirm-password">
                Confirm password
              </label>
              <div className="password-input-wrapper">
                <input
                  id="register-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Enter your password again"
                  autoComplete="new-password"
                  maxLength={128}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowConfirmPassword((current) => !current)
                  }
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            <label className="auth-terms">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(event) => setAcceptedTerms(event.target.checked)}
              />
              <span>
                I agree to the applicable terms and privacy policy.
              </span>
            </label>

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? (
                <>
                  <LoaderCircle size={18} className="auth-spinner" />
                  Creating account...
                </>
              ) : (
                <>
                  Create account
                  <LockKeyhole size={17} />
                </>
              )}
            </button>
          </form>

          <div className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>

          <div className="auth-security-note">
            <ShieldCheck size={16} />
            Your account details are handled securely.
          </div>
        </div>

        <div className="auth-mobile-footer">
          <ShieldCheck size={15} />
          Making digital security more accessible.
        </div>
      </section>
    </main>
  );
}

export default Register;
