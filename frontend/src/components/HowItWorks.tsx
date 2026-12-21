
import {
  ArrowRight,
  FileSearch,
  LayoutDashboard,
  ShieldCheck,
  UserRoundPlus,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserRoundPlus,
    title: "Create your account",
    description:
      "Register to access your personal security dashboard and available protection tools.",
  },
  {
    number: "02",
    icon: FileSearch,
    title: "Choose a security tool",
    description:
      "Select the appropriate tool to investigate a message, website address, password or public IP address.",
  },
  {
    number: "03",
    icon: LayoutDashboard,
    title: "Review your results",
    description:
      "Understand the findings, examine security indicators and follow practical recommendations.",
  },
];

const HowItWorks = () => {
  return (
    <section className="how-section" id="how-it-works">
      <div className="how-container">
        <div className="how-heading">
          <div className="section-eyebrow">
            <span />
            GETTING STARTED
          </div>

          <h2>
            Better security starts
            <br />
            <span>with informed decisions.</span>
          </h2>

          <p>
            CyberGuard NG brings essential digital protection and
            cybersecurity knowledge together in one accessible platform.
          </p>
        </div>

        <div className="how-steps">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article className="how-step" key={step.number}>
                <div className="how-step-top">
                  <div className="how-step-icon">
                    <Icon size={24} strokeWidth={1.8} />
                  </div>

                  <span>{step.number}</span>
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </article>
            );
          })}
        </div>

        <div className="how-note">
          <span>
            <ShieldCheck size={18} />
          </span>
          <p>
            Security assessments provide useful indicators, but no
            automated result can guarantee that a digital resource is safe.
          </p>
          <a href="/register">
            Get started
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
