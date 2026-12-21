import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [message, setMessage] = useState("");

  const passwordChecks = [
    {
      label: "At least 8 characters",
      valid: password.length >= 8,
    },
    {
      label: "Contains an uppercase letter",
      valid: /[A-Z]/.test(password),
    },
    {
      label: "Contains a number",
      valid: /\d/.test(password),
    },
    {
      label: "Contains a special character",
      valid: /[^A-Za-z0-9]/.test(password),
    },
  ];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!fullName.trim() || !email.trim() || !password) {
      setMessage("Complete all required fields before continuing.");
      return;
    }

    if (passwordChecks.some((check) => !check.valid)) {
      setMessage("Your password does not meet all the requirements.");
      return;
    }

    if (!acceptedTerms) {
      setMessage("Please accept the terms before creating your account.");
      return;
    }

    setMessage(
      "Your registration form is ready. Backend account creation will be connected in the next integration stage."
    );
  };

  return (
    <main className="auth-page register-page">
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

      <section className="auth-card register-card">
        <div className="auth-card-heading">
          <div className="auth-symbol">
            <ShieldCheck size={23} />
          </div>

          <span className="auth-eyebrow">GET STARTED</span>
          <h1>Create your account.</h1>
          <p>
            Set up your account and take a more informed approach to
            protecting your digital life.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="register-name">Full name</label>

            <div className="auth-input-wrapper">
              <UserRound size={17} />
              <input
                id="register-name"
                type="text"
                placeholder="Enter your full name"
                autoComplete="name"
                value={fullName}
                onChange={(event) => {
                  setFullName(event.target.value);
                  setMessage("");
                }}
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="register-email">Email address</label>

            <div className="auth-input-wrapper">
              <Mail size={17} />
              <input
                id="register-email"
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
            <label htmlFor="register-password">Create password</label>

            <div className="auth-input-wrapper">
              <LockKeyhole size={17} />
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                autoComplete="new-password"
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

            <div className="password-requirements">
              <span className="requirements-title">
                Password requirements
              </span>

              <div className="requirements-grid">
                {passwordChecks.map((check) => (
                  <div
                    className={`requirement-item ${check.valid ? "valid" : ""}`}
                    key={check.label}
                  >
                    <Check size={13} />
                    <span>{check.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <label className="auth-terms">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => {
                setAcceptedTerms(event.target.checked);
                setMessage("");
              }}
            />
            <span>
              I agree to the platform's terms and privacy policy.
            </span>
          </label>

          {message && (
            <div className="auth-message" role="status">
              {message}
            </div>
          )}

          <button type="submit" className="button button-primary auth-submit">
            Create account
            <ArrowRight size={17} />
          </button>
        </form>

        <div className="auth-switch">
          <span>Already have an account?</span>
          <Link to="/login">Sign in</Link>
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

export default Register;
