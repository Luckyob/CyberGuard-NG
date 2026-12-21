
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  ShieldCheck,
  ShieldAlert,
  Lightbulb,
  RotateCcw,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  assessPassword,
  type PasswordAssessmentResponse,
} from "../lib/password";
import "../styles/password.css";

function PasswordAssessment() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [result, setResult] =
    useState<PasswordAssessmentResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const score = result
    ? Math.max(0, Math.min(100, result.score))
    : 0;

  const handleAssessment = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!password.trim()) {
      setError("Enter a password to assess.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const assessment = await assessPassword(password);
      setResult(assessment);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to assess this password."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetAssessment = () => {
    setPassword("");
    setResult(null);
    setError("");
    setShowPassword(false);
  };

  return (
    <main className="password-tool-page">
      <header className="password-tool-header">
        <Link to="/dashboard" className="password-back-link">
          <ArrowLeft size={18} />
          Back to dashboard
        </Link>

        <div className="password-tool-brand">
          <span className="password-brand-icon">
            <ShieldCheck size={22} />
          </span>
          <span>CyberGuard NG</span>
        </div>
      </header>

      <section className="password-tool-content">
        <div className="password-tool-intro">
          <span className="password-tool-eyebrow">
            SECURITY TOOL
          </span>
          <h1>Password Strength Assessment</h1>
          <p>
            Evaluate password strength, estimate resistance to
            cracking, and get practical recommendations for
            improving your password security.
          </p>
        </div>

        <div className="password-assessment-card">
          <div className="password-card-heading">
            <div className="password-heading-icon">
              <KeyRound size={22} />
            </div>
            <div>
              <h2>Assess your password</h2>
              <p>
                Enter a password to receive a security assessment.
              </p>
            </div>
          </div>

          <form onSubmit={handleAssessment}>
            <label htmlFor="password-assessment-input">
              Password
            </label>

            <div className="password-assessment-input">
              <input
                id="password-assessment-input"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError("");
                  setResult(null);
                }}
                placeholder="Enter a password to assess"
                minLength={1}
                maxLength={128}
                autoComplete="off"
                spellCheck={false}
                required
              />

              <button
                type="button"
                className="password-visibility-button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>

            <div className="password-input-meta">
              <span>Keep your password private.</span>
              <span>{password.length}/128</span>
            </div>

            {error && (
              <div className="password-error-message" role="alert">
                <ShieldAlert size={17} />
                {error}
              </div>
            )}

            <button
              type="submit"
              className="password-assess-button"
              disabled={loading || !password.length}
            >
              {loading ? (
                <>
                  <LoaderCircle className="password-spinner" size={18} />
                  Assessing password...
                </>
              ) : (
                <>
                  Assess password
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="password-privacy-note">
            <ShieldCheck size={17} />
            <span>
              Your password is sent only to the CyberGuard NG
              assessment endpoint and is not saved by this page.
            </span>
          </div>
        </div>

        {result && (
          <section className="password-results" aria-live="polite">
            <div className="password-results-heading">
              <div>
                <span className="password-tool-eyebrow">
                  ASSESSMENT COMPLETE
                </span>
                <h2>Security assessment</h2>
              </div>

              <button
                type="button"
                className="password-reset-button"
                onClick={resetAssessment}
              >
                <RotateCcw size={16} />
                New assessment
              </button>
            </div>

            <div className="password-score-card">
              <div className="password-score-top">
                <div>
                  <span className="password-result-label">
                    Password strength
                  </span>
                  <h3>{result.strength}</h3>
                </div>

                <div className="password-score-number">
                  <strong>{result.score}</strong>
                  <span>Score</span>
                </div>
              </div>

              <div className="password-score-track">
                <div
                  className="password-score-fill"
                  style={{ width: `${score}%` }}
                />
              </div>

              <div className="password-score-footer">
                <span>Assessment score</span>
                <strong>{result.score}</strong>
              </div>
            </div>

            <div className="password-metrics-grid">
              <article className="password-metric-card">
                <span>Entropy</span>
                <strong>
                  {result.entropy_bits} bits
                </strong>
                <small>Estimated password unpredictability</small>
              </article>

              <article className="password-metric-card">
                <span>Crack resistance</span>
                <strong className="password-crack-resistance">
                  {result.estimated_crack_resistance}
                </strong>
                <small>Estimated resistance to cracking</small>
              </article>
            </div>

            <div className="password-detail-grid">
              <article className="password-detail-card">
                <div className="password-detail-heading">
                  <ShieldAlert size={19} />
                  <h3>Findings</h3>
                </div>

                {result.findings.length > 0 ? (
                  <ul>
                    {result.findings.map((finding, index) => (
                      <li key={`${index}-${finding}`}>
                        {finding}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="password-no-items">
                    No findings were returned.
                  </p>
                )}
              </article>

              <article className="password-detail-card">
                <div className="password-detail-heading recommendations">
                  <Lightbulb size={19} />
                  <h3>Recommendations</h3>
                </div>

                {result.recommendations.length > 0 ? (
                  <ul>
                    {result.recommendations.map(
                      (recommendation, index) => (
                        <li key={`${index}-${recommendation}`}>
                          {recommendation}
                        </li>
                      )
                    )}
                  </ul>
                ) : (
                  <p className="password-no-items">
                    No recommendations were returned.
                  </p>
                )}
              </article>
            </div>

            <div className="password-assessment-status">
              <CheckCircle2 size={17} />
              <span>
                {result.assessed_locally
                  ? "Assessment performed locally."
                  : "Assessment completed by the backend service."}
              </span>
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

export default PasswordAssessment;
