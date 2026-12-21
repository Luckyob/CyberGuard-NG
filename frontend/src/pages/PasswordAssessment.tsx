
import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  ShieldCheck,
  ShieldAlert,
  LoaderCircle,
  LockKeyhole,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";
import { Link } from "react-router-dom";
import { assessPassword } from "../lib/password";
import type { PasswordAssessmentResponse } from "../lib/types";

function PasswordAssessment() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<PasswordAssessmentResponse | null>(null);

  const handleAssessment = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setResult(null);

    if (!password.trim()) {
      setError("Enter a password to assess.");
      return;
    }

    if (password.length > 128) {
      setError("Password must not exceed 128 characters.");
      return;
    }

    setLoading(true);

    try {
      const assessment = await assessPassword(password);
      setResult(assessment);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to assess this password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const score = result
    ? Math.min(100, Math.max(0, result.score))
    : 0;

  const getScoreColor = () => {
    if (score >= 80) return "strong";
    if (score >= 60) return "good";
    if (score >= 40) return "moderate";
    return "weak";
  };

  return (
    <main className="password-tool-page">
      <div className="password-tool-container">
        <Link to="/dashboard" className="password-tool-back">
          <ArrowLeft size={18} />
          Back to dashboard
        </Link>

        <header className="password-tool-header">
          <div className="password-tool-icon">
            <LockKeyhole size={25} />
          </div>
          <p className="password-tool-eyebrow">
            CYBERGUARD NG SECURITY TOOL
          </p>
          <h1>Password Security Assessment</h1>
          <p>
            Evaluate password strength, estimate resistance to cracking,
            and get practical recommendations to improve your security.
          </p>
        </header>

        <section className="password-tool-panel">
          <form onSubmit={handleAssessment}>
            <label htmlFor="password-assessment-input">
              Password to assess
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
                maxLength={128}
                autoComplete="off"
                spellCheck={false}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <p className="password-tool-privacy">
              <ShieldCheck size={15} />
              Do not enter a password you currently use for an important
              account. Use a test password instead.
            </p>

            {error && (
              <div className="password-tool-error" role="alert">
                <AlertTriangle size={17} />
                {error}
              </div>
            )}

            <button
              className="password-assess-button"
              type="submit"
              disabled={loading || !password}
            >
              {loading ? (
                <>
                  <LoaderCircle size={18} className="password-spinner" />
                  Assessing password...
                </>
              ) : (
                <>
                  <ShieldCheck size={18} />
                  Assess password
                </>
              )}
            </button>
          </form>
        </section>

        {result && (
          <section className="password-results" aria-live="polite">
            <div className="password-results-heading">
              <div>
                <p className="password-tool-eyebrow">
                  ASSESSMENT RESULTS
                </p>
                <h2>Your password assessment</h2>
              </div>

              <span className={`password-strength-badge ${getScoreColor()}`}>
                {result.strength}
              </span>
            </div>

            <div className="password-score-card">
              <div className={`password-score-value ${getScoreColor()}`}>
                <strong>{result.score}</strong>
                <span>/ 100</span>
              </div>

              <div className="password-score-details">
                <h3>Security score</h3>
                <p>
                  The score reflects the assessment returned by CyberGuard NG.
                </p>

                <div className="password-score-track">
                  <div
                    className={`password-score-fill ${getScoreColor()}`}
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="password-metrics">
              <article>
                <span>Entropy</span>
                <strong>{result.entropy_bits.toFixed(2)} bits</strong>
              </article>

              <article>
                <span>Estimated crack resistance</span>
                <strong>{result.estimated_crack_resistance}</strong>
              </article>

              <article>
                <span>Assessment method</span>
                <strong>
                  {result.assessed_locally
                    ? "Local assessment"
                    : "Server assessment"}
                </strong>
              </article>
            </div>

            <div className="password-result-section">
              <h3>
                <ShieldAlert size={19} />
                Findings
              </h3>

              {result.findings.length ? (
                <ul>
                  {result.findings.map((finding, index) => (
                    <li key={`${index}-${finding}`}>
                      <AlertTriangle size={16} />
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No findings were returned.</p>
              )}
            </div>

            <div className="password-result-section">
              <h3>
                <Lightbulb size={19} />
                Recommendations
              </h3>

              {result.recommendations.length ? (
                <ul>
                  {result.recommendations.map((recommendation, index) => (
                    <li key={`${index}-${recommendation}`}>
                      <CheckCircle2 size={16} />
                      <span>{recommendation}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No recommendations were returned.</p>
              )}
            </div>

            <p className="password-result-disclaimer">
              This assessment is an indicator, not a guarantee that a password
              is secure against every attack.
            </p>
          </section>
        )}
      </div>
    </main>
  );
}

export default PasswordAssessment;
