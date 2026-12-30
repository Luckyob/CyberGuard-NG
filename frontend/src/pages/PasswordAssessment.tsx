
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  ShieldCheck,
  ShieldAlert,
  LockKeyhole,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Copy,
  RefreshCw,
  KeyRound,
  Settings2,
  Check,
  Sparkles,
  Info,
} from "lucide-react";
import { Link } from "react-router-dom";

type Strength = "Very Weak" | "Weak" | "Fair" | "Strong" | "Very Strong";

type CharacterOptions = {
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
};

const CHARACTER_SETS = {
  uppercase: "ABCDEFGHJKLMNPQRSTUVWXYZ",
  lowercase: "abcdefghijkmnopqrstuvwxyz",
  numbers: "23456789",
  symbols: "!@#$%^&*()-_=+[]{}?",
};

const COMMON_PASSWORDS = new Set([
  "password",
  "password123",
  "12345678",
  "123456789",
  "1234567890",
  "qwerty123",
  "qwertyuiop",
  "admin123",
  "letmein",
  "welcome123",
  "iloveyou",
  "abc123",
  "password1",
  "11111111",
  "00000000",
  "12341234",
  "admin",
  "administrator",
  "welcome",
  "monkey",
  "dragon",
  "football",
  "sunshine",
  "princess",
]);

const STRENGTH_LEVELS: Strength[] = [
  "Very Weak",
  "Weak",
  "Fair",
  "Strong",
  "Very Strong",
];

function randomIndex(max: number): number {
  if (!Number.isInteger(max) || max < 1) {
    throw new Error("Invalid random selection range.");
  }

  const range = 0x100000000;
  const limit = range - (range % max);
  const values = new Uint32Array(1);

  do {
    crypto.getRandomValues(values);
  } while (values[0] >= limit);

  return values[0] % max;
}

function secureShuffle<T>(items: T[]): T[] {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function generatePassword(
  length: number,
  options: CharacterOptions
): string {
  const selectedSets = Object.entries(CHARACTER_SETS)
    .filter(([key]) => options[key as keyof CharacterOptions])
    .map(([, value]) => value);

  if (!selectedSets.length) {
    throw new Error("Select at least one character type.");
  }

  if (length < selectedSets.length) {
    throw new Error(
      "Password length is too short for the selected character types."
    );
  }

  const allCharacters = selectedSets.join("");

  const requiredCharacters = selectedSets.map(
    (set) => set[randomIndex(set.length)]
  );

  const remainingCharacters = Array.from(
    { length: length - requiredCharacters.length },
    () => allCharacters[randomIndex(allCharacters.length)]
  );

  return secureShuffle([
    ...requiredCharacters,
    ...remainingCharacters,
  ]).join("");
}

function analysePassword(password: string) {
  const checks = {
    length: password.length >= 12,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    numbers: /[0-9]/.test(password),
    symbols: /[^A-Za-z0-9]/.test(password),
  };

  const normalised = password.toLowerCase();
  const common = COMMON_PASSWORDS.has(normalised);

  const predictablePatterns = [
    "123456",
    "654321",
    "abcdef",
    "qwerty",
    "asdfgh",
    "111111",
    "000000",
    "password",
  ];

  const predictable = predictablePatterns.some((pattern) =>
    normalised.includes(pattern)
  );

  const repeated = /(.)\1{3,}/.test(password);
  const sequential =
    /(?:0123|1234|2345|3456|4567|5678|6789|abcd|bcde|cdef)/i.test(
      password
    );

  const variety = [
    checks.uppercase,
    checks.lowercase,
    checks.numbers,
    checks.symbols,
  ].filter(Boolean).length;

  let score = 0;

  if (password.length >= 8) score += 15;
  if (password.length >= 12) score += 15;
  if (password.length >= 16) score += 15;
  if (password.length >= 20) score += 10;

  score += variety * 10;

  if (password.length >= 12 && variety >= 3) score += 10;
  if (password.length >= 16 && variety === 4) score += 5;

  if (common) score -= 45;
  if (predictable) score -= 20;
  if (repeated) score -= 10;
  if (sequential) score -= 10;

  score = Math.max(0, Math.min(100, score));

  let strength: Strength;

  if (score < 20) strength = "Very Weak";
  else if (score < 40) strength = "Weak";
  else if (score < 60) strength = "Fair";
  else if (score < 80) strength = "Strong";
  else strength = "Very Strong";

  const findings: string[] = [];
  const recommendations: string[] = [];

  if (password.length < 12) {
    findings.push("Your password is shorter than the recommended 12 characters.");
    recommendations.push("Use at least 12–16 characters.");
  }

  if (!checks.uppercase) {
    findings.push("No uppercase letters detected.");
    recommendations.push("Include uppercase letters.");
  }

  if (!checks.lowercase) {
    findings.push("No lowercase letters detected.");
    recommendations.push("Include lowercase letters.");
  }

  if (!checks.numbers) {
    findings.push("No numbers detected.");
    recommendations.push("Consider including numbers.");
  }

  if (!checks.symbols) {
    findings.push("No special characters detected.");
    recommendations.push("Consider including special characters.");
  }

  if (common) {
    findings.push("This password matches a commonly used password.");
    recommendations.push("Avoid common passwords and predictable phrases.");
  }

  if (predictable) {
    findings.push("A predictable character sequence was detected.");
    recommendations.push("Avoid keyboard patterns and sequential characters.");
  }

  if (repeated) {
    findings.push("Several consecutive characters are repeated.");
    recommendations.push("Avoid long repeated-character sequences.");
  }

  if (sequential) {
    findings.push("A sequential character pattern was detected.");
    recommendations.push("Avoid predictable sequences.");
  }

  if (password.length >= 16 && variety >= 3 && !common) {
    recommendations.push(
      "Your password has a good foundation. Keep it unique to one account."
    );
  }

  if (!findings.length) {
    findings.push("No obvious weaknesses were detected by these checks.");
  }

  const alphabetSize =
    (checks.lowercase ? 26 : 0) +
    (checks.uppercase ? 26 : 0) +
    (checks.numbers ? 10 : 0) +
    (checks.symbols ? 32 : 0);

  const entropy = password.length
    ? password.length * Math.log2(Math.max(alphabetSize, 1))
    : 0;

  return {
    score,
    strength,
    checks,
    findings,
    recommendations,
    entropy,
    common,
    predictable,
  };
}

function PasswordAssessment() {
  const [activeTab, setActiveTab] = useState<"tester" | "generator">("tester");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [length, setLength] = useState(16);
  const [quantity, setQuantity] = useState(5);

  const [options, setOptions] = useState<CharacterOptions>({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });

  const [generatedPasswords, setGeneratedPasswords] = useState<string[]>([]);
  const [copiedPassword, setCopiedPassword] = useState("");
  const [copiedAll, setCopiedAll] = useState(false);
  const [generatorError, setGeneratorError] = useState("");

  const analysis = useMemo(
    () => (password ? analysePassword(password) : null),
    [password]
  );

  const toggleOption = (key: keyof CharacterOptions) => {
    setOptions((current) => ({
      ...current,
      [key]: !current[key],
    }));
    setGeneratorError("");
  };

  const handleGenerate = () => {
    try {
      const passwords = Array.from({ length: quantity }, () =>
        generatePassword(length, options)
      );

      setGeneratedPasswords(passwords);
      setGeneratorError("");
      setCopiedPassword("");
      setCopiedAll(false);
    } catch (error) {
      setGeneratorError(
        error instanceof Error
          ? error.message
          : "Unable to generate passwords."
      );
    }
  };

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedPassword(value);
      setCopiedAll(false);

      window.setTimeout(() => setCopiedPassword(""), 2000);
    } catch {
      setGeneratorError(
        "Unable to access clipboard. Please copy the password manually."
      );
    }
  };

  const handleCopyAll = async () => {
    try {
      await navigator.clipboard.writeText(generatedPasswords.join("\n"));
      setCopiedAll(true);

      window.setTimeout(() => setCopiedAll(false), 2000);
    } catch {
      setGeneratorError("Unable to copy passwords to clipboard.");
    }
  };

  const handleTabChange = (tab: "tester" | "generator") => {
    setActiveTab(tab);
    setGeneratorError("");
  };

  const getStrengthClass = (strength: Strength) =>
    strength.toLowerCase().replace(" ", "-");

  const enabledCount = Object.values(options).filter(Boolean).length;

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
            CYBERGUARD NG SECURITY TOOLS
          </p>

          <h1>Password Security Centre</h1>

          <p>
            Test password strength, identify security weaknesses and
            generate stronger passwords to protect your accounts.
          </p>
        </header>

        <section className="password-workspace">
          <div className="password-tab-navigation">
            <button
              type="button"
              className={`password-tab ${activeTab === "tester" ? "active" : ""}`}
              onClick={() => handleTabChange("tester")}
            >
              <ShieldCheck size={18} />
              Password Tester
            </button>

            <button
              type="button"
              className={`password-tab ${activeTab === "generator" ? "active" : ""}`}
              onClick={() => handleTabChange("generator")}
            >
              <KeyRound size={18} />
              Password Generator
            </button>
          </div>

          {activeTab === "tester" && (
            <section className="password-feature-content">
              <div className="password-feature-heading">
                <div>
                  <h2>Test your password</h2>
                  <p>
                    Enter a password to see its strength and identify
                    areas that need improvement.
                  </p>
                </div>

                <div className="password-feature-symbol">
                  <ShieldCheck size={23} />
                </div>
              </div>

              <label
                className="password-field-label"
                htmlFor="password-assessment-input"
              >
                Enter password
              </label>

              <div className="password-assessment-input">
                <input
                  id="password-assessment-input"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value.slice(0, 128))
                  }
                  placeholder="Type your password here..."
                  maxLength={128}
                  autoComplete="off"
                  spellCheck={false}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>

                {password && (
                  <button
                    type="button"
                    onClick={() => {
                      setPassword("");
                      setShowPassword(false);
                    }}
                    aria-label="Clear password"
                    className="password-clear-button"
                  >
                    Clear
                  </button>
                )}
              </div>

              <p className="password-tool-privacy">
                <ShieldCheck size={16} />
                Your password is analysed locally in your browser. It is
                not sent to the CyberGuard NG server or stored.
              </p>

              {!password && (
                <div className="password-empty-state">
                  <LockKeyhole size={30} />
                  <h3>Ready to test your password?</h3>
                  <p>
                    Start typing above to receive an instant security
                    assessment.
                  </p>
                </div>
              )}

              {analysis && (
                <div className="password-live-results" aria-live="polite">
                  <div className="password-strength-overview">
                    <div className="password-strength-top">
                      <div>
                        <span className="password-section-label">
                          PASSWORD STRENGTH
                        </span>
                        <h3>Your password is</h3>
                      </div>

                      <span
                        className={`password-strength-badge ${getStrengthClass(
                          analysis.strength
                        )}`}
                      >
                        {analysis.strength}
                      </span>
                    </div>

                    <div className="password-strength-meter">
                      {STRENGTH_LEVELS.map((level, index) => (
                        <div
                          key={level}
                          className={`password-strength-segment ${
                            index <=
                            STRENGTH_LEVELS.indexOf(analysis.strength)
                              ? getStrengthClass(analysis.strength)
                              : ""
                          }`}
                        />
                      ))}
                    </div>

                    <div className="password-strength-footer">
                      <span>Security assessment score</span>
                      <strong>{analysis.score}/100</strong>
                    </div>
                  </div>

                  <div className="password-requirements">
                    <h3>
                      <ShieldCheck size={19} />
                      Security requirements
                    </h3>

                    <div className="password-requirement-grid">
                      {[
                        {
                          key: "length",
                          label: "At least 12 characters",
                        },
                        {
                          key: "uppercase",
                          label: "Uppercase letters",
                        },
                        {
                          key: "lowercase",
                          label: "Lowercase letters",
                        },
                        {
                          key: "numbers",
                          label: "Numbers",
                        },
                        {
                          key: "symbols",
                          label: "Special characters",
                        },
                      ].map((item) => {
                        const passed =
                          analysis.checks[
                            item.key as keyof typeof analysis.checks
                          ];

                        return (
                          <div
                            key={item.key}
                            className={`password-requirement ${
                              passed ? "passed" : "failed"
                            }`}
                          >
                            {passed ? (
                              <CheckCircle2 size={17} />
                            ) : (
                              <AlertTriangle size={17} />
                            )}
                            <span>{item.label}</span>
                            <strong>
                              {passed ? "Passed" : "Missing"}
                            </strong>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="password-analysis-metrics">
                    <article>
                      <span>Characters</span>
                      <strong>{password.length}</strong>
                    </article>

                    <article>
                      <span>Character types</span>
                      <strong>
                        {[
                          analysis.checks.uppercase,
                          analysis.checks.lowercase,
                          analysis.checks.numbers,
                          analysis.checks.symbols,
                        ].filter(Boolean).length}/4
                      </strong>
                    </article>

                    <article>
                      <span>Estimated entropy</span>
                      <strong>
                        {analysis.entropy.toFixed(1)} bits
                      </strong>
                    </article>
                  </div>

                  <div className="password-result-section">
                    <h3>
                      <ShieldAlert size={19} />
                      Security findings
                    </h3>

                    <ul>
                      {analysis.findings.map((finding, index) => (
                        <li key={index}>
                          <AlertTriangle size={16} />
                          <span>{finding}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="password-result-section">
                    <h3>
                      <Lightbulb size={19} />
                      Recommendations
                    </h3>

                    <ul>
                      {analysis.recommendations.map(
                        (recommendation, index) => (
                          <li key={index}>
                            <CheckCircle2 size={16} />
                            <span>{recommendation}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="password-analysis-note">
                    <Info size={17} />
                    <p>
                      This is a local heuristic assessment, not a
                      guarantee against password cracking. Entropy is
                      an estimate based on character variety and length.
                      It does not represent a verified crack time.
                    </p>
                  </div>
                </div>
              )}
            </section>
          )}

          {activeTab === "generator" && (
            <section className="password-feature-content">
              <div className="password-feature-heading">
                <div>
                  <h2>Generate secure passwords</h2>
                  <p>
                    Create random passwords with custom lengths and
                    character combinations.
                  </p>
                </div>

                <div className="password-feature-symbol">
                  <Sparkles size={23} />
                </div>
              </div>

              <div className="password-generator-settings">
                <div className="password-setting-block">
                  <div className="password-setting-heading">
                    <label htmlFor="password-length">
                      Password length
                    </label>
                    <strong>{length} characters</strong>
                  </div>

                  <input
                    id="password-length"
                    className="password-range"
                    type="range"
                    min={8}
                    max={32}
                    value={length}
                    onChange={(event) => {
                      setLength(Number(event.target.value));
                      setGeneratedPasswords([]);
                    }}
                  />

                  <div className="password-range-labels">
                    <span>8 characters</span>
                    <span>32 characters</span>
                  </div>
                </div>

                <div className="password-setting-block">
                  <label htmlFor="password-quantity">
                    Number of passwords
                  </label>

                  <select
                    id="password-quantity"
                    value={quantity}
                    onChange={(event) => {
                      setQuantity(Number(event.target.value));
                      setGeneratedPasswords([]);
                    }}
                  >
                    <option value={1}>1 password</option>
                    <option value={5}>5 passwords</option>
                    <option value={10}>10 passwords</option>
                    <option value={20}>20 passwords</option>
                  </select>
                </div>

                <div className="password-setting-block">
                  <div className="password-setting-heading">
                    <label>Character options</label>
                    <Settings2 size={18} />
                  </div>

                  <div className="password-character-options">
                    <label className="password-option">
                      <input
                        type="checkbox"
                        checked={options.uppercase}
                        onChange={() => toggleOption("uppercase")}
                      />
                      <span className="password-option-check">
                        <Check size={13} />
                      </span>
                      <span>
                        <strong>Uppercase letters</strong>
                        <small>A–Z</small>
                      </span>
                    </label>

                    <label className="password-option">
                      <input
                        type="checkbox"
                        checked={options.lowercase}
                        onChange={() => toggleOption("lowercase")}
                      />
                      <span className="password-option-check">
                        <Check size={13} />
                      </span>
                      <span>
                        <strong>Lowercase letters</strong>
                        <small>a–z</small>
                      </span>
                    </label>

                    <label className="password-option">
                      <input
                        type="checkbox"
                        checked={options.numbers}
                        onChange={() => toggleOption("numbers")}
                      />
                      <span className="password-option-check">
                        <Check size={13} />
                      </span>
                      <span>
                        <strong>Numbers</strong>
                        <small>0–9</small>
                      </span>
                    </label>

                    <label className="password-option">
                      <input
                        type="checkbox"
                        checked={options.symbols}
                        onChange={() => toggleOption("symbols")}
                      />
                      <span className="password-option-check">
                        <Check size={13} />
                      </span>
                      <span>
                        <strong>Special characters</strong>
                        <small>!@#$%^&*</small>
                      </span>
                    </label>
                  </div>

                  <p className="password-option-summary">
                    {enabledCount} of 4 character types selected.
                  </p>
                </div>

                {generatorError && (
                  <div className="password-tool-error" role="alert">
                    <AlertTriangle size={17} />
                    {generatorError}
                  </div>
                )}

                <button
                  type="button"
                  className="password-generate-button"
                  onClick={handleGenerate}
                >
                  <Sparkles size={18} />
                  Generate {quantity} {quantity === 1 ? "Password" : "Passwords"}
                </button>
              </div>

              {generatedPasswords.length > 0 && (
                <div className="password-generated-results">
                  <div className="password-generated-heading">
                    <div>
                      <h3>Your generated passwords</h3>
                      <p>
                        {generatedPasswords.length} secure random passwords
                        created.
                      </p>
                    </div>

                    <button
                      type="button"
                      className="password-copy-all"
                      onClick={handleCopyAll}
                    >
                      {copiedAll ? (
                        <Check size={16} />
                      ) : (
                        <Copy size={16} />
                      )}
                      {copiedAll ? "Copied all" : "Copy all"}
                    </button>
                  </div>

                  <div className="password-generated-list">
                    {generatedPasswords.map((generated, index) => (
                      <div
                        className="password-generated-item"
                        key={`${index}-${generated}`}
                      >
                        <span className="password-generated-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <code>{generated}</code>

                        <button
                          type="button"
                          onClick={() => handleCopy(generated)}
                          aria-label={`Copy password ${index + 1}`}
                        >
                          {copiedPassword === generated ? (
                            <Check size={17} />
                          ) : (
                            <Copy size={17} />
                          )}
                          <span>
                            {copiedPassword === generated
                              ? "Copied"
                              : "Copy"}
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="password-regenerate-button"
                    onClick={handleGenerate}
                  >
                    <RefreshCw size={17} />
                    Generate another batch
                  </button>

                  <div className="password-generator-note">
                    <ShieldCheck size={17} />
                    <p>
                      Passwords are generated locally using your
                      browser's cryptographically secure random number
                      generator. They are not sent to our server or saved
                      by CyberGuard NG.
                    </p>
                  </div>
                </div>
              )}
            </section>
          )}
        </section>

        <footer className="password-tool-footer">
          <ShieldCheck size={17} />
          <span>
            CyberGuard NG — Helping you build stronger password security.
          </span>
        </footer>
      </div>
    </main>
  );
}

export default PasswordAssessment;
