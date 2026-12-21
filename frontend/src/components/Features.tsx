
import {
  ArrowUpRight,
  Fingerprint,
  Globe,
  Link2,
  MailWarning,
  QrCode,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: MailWarning,
    number: "01",
    title: "Phishing Detection",
    description:
      "Examine suspicious messages and identify common phishing indicators, manipulation tactics and potentially dangerous links.",
    label: "Message security",
    color: "blue",
  },
  {
    icon: Link2,
    number: "02",
    title: "URL Security Scanner",
    description:
      "Investigate website addresses using threat intelligence to identify malicious and suspicious URLs.",
    label: "Web protection",
    color: "purple",
  },
  {
    icon: Fingerprint,
    number: "03",
    title: "Password Security",
    description:
      "Evaluate password strength, discover weaknesses and receive practical recommendations for stronger credentials.",
    label: "Account security",
    color: "green",
  },
  {
    icon: Globe,
    number: "04",
    title: "IP Reputation Checker",
    description:
      "Investigate public IP addresses using reputation intelligence and abuse reporting information.",
    label: "Threat intelligence",
    color: "orange",
  },
  {
    icon: QrCode,
    number: "05",
    title: "QR Code Security",
    description:
      "Inspect QR code destinations before visiting unfamiliar websites or interacting with unknown digital content.",
    label: "Mobile protection",
    color: "cyan",
  },
  {
    icon: ShieldCheck,
    number: "06",
    title: "File Security",
    description:
      "Submit files for security analysis and investigate potential threats using supported threat intelligence services.",
    label: "File protection",
    color: "pink",
  },
];

const Features = () => {
  return (
    <section className="features-section" id="features">
      <div className="section-container">
        <div className="section-heading">
          <div className="section-eyebrow">
            <span />
            DIGITAL PROTECTION
          </div>

          <h2>
            Security tools for a
            <br />
            <span>safer digital experience.</span>
          </h2>

          <p>
            From suspicious messages to potentially dangerous files,
            access practical security tools designed to help you
            understand and investigate digital threats.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="feature-card" key={feature.number}>
                <div className="feature-card-top">
                  <div className={`feature-icon ${feature.color}`}>
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <span className="feature-number">
                    {feature.number}
                  </span>
                </div>

                <div className="feature-content">
                  <span className="feature-label">
                    {feature.label}
                  </span>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>
                </div>

                <a href="/register" className="feature-link">
                  Explore tool
                  <ArrowUpRight size={16} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
