
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  ShieldEllipsis,
  ScanSearch,
} from "lucide-react";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="hero-grid" />
      </div>

      <div className="hero-content">
        <div className="hero-announcement">
          <span className="announcement-indicator" />
          Digital security, made accessible
          <ArrowUpRight size={14} />
        </div>

        <h1>
          Take control of
          <br />
          your <span>digital security.</span>
        </h1>

        <p className="hero-description">
          Protect what matters in a connected world. Detect suspicious
          activity, assess digital threats, and build stronger security
          habits with CyberGuard NG.
        </p>

        <div className="hero-actions">
          <a href="/register" className="button button-primary hero-primary">
            Explore CyberGuard
            <ArrowRight size={18} />
          </a>

          <a href="#features" className="button button-secondary">
            Explore protection
          </a>
        </div>

        <div className="hero-trust">
          <div className="trust-item">
            <CheckCircle2 size={16} />
            Practical protection
          </div>
          <div className="trust-item">
            <CheckCircle2 size={16} />
            Accessible education
          </div>
          <div className="trust-item">
            <CheckCircle2 size={16} />
            Security awareness
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="security-orbit orbit-one" />
        <div className="security-orbit orbit-two" />

        <div className="security-panel">
          <div className="security-panel-top">
            <div className="panel-heading">
              <span className="panel-icon">
                <ShieldCheck size={19} />
              </span>
              <div>
                <strong>Security overview</strong>
                <small>CyberGuard protection</small>
              </div>
            </div>

            <span className="live-indicator">
              <span />
              LIVE
            </span>
          </div>

          <div className="security-core">
            <div className="core-ring">
              <ShieldEllipsis size={53} strokeWidth={1.4} />
              <span className="core-dot" />
            </div>
            <strong>Your security matters.</strong>
            <p>Stay informed. Stay protected.</p>
          </div>

          <div className="security-divider" />

          <div className="security-activities">
            <div className="activity-row">
              <span className="activity-icon activity-blue">
                <ScanSearch size={17} />
              </span>
              <div className="activity-description">
                <strong>Threat analysis</strong>
                <small>Investigate suspicious activity</small>
              </div>
              <ArrowUpRight size={16} className="activity-arrow" />
            </div>

            <div className="activity-row">
              <span className="activity-icon activity-green">
                <ShieldCheck size={17} />
              </span>
              <div className="activity-description">
                <strong>Digital protection</strong>
                <small>Make informed security decisions</small>
              </div>
              <ArrowUpRight size={16} className="activity-arrow" />
            </div>
          </div>
        </div>

        <div className="floating-security-tag">
          <span className="floating-check">
            <CheckCircle2 size={18} />
          </span>
          <div>
            <strong>Security starts here</strong>
            <small>Knowledge is your first defence</small>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
