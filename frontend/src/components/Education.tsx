
import {
  ArrowRight,
  AudioLines,
  BookOpen,
  BrainCircuit,
  GraduationCap,
  MessageSquareText,
  Mic,
  ShieldCheck,
  Sparkles,
  Volume2,
} from "lucide-react";

const learningPaths = [
  {
    icon: ShieldCheck,
    title: "Cybersecurity fundamentals",
    description:
      "Understand essential security concepts, common threats and everyday protection practices.",
    level: "BEGINNER",
  },
  {
    icon: BrainCircuit,
    title: "Threat awareness",
    description:
      "Learn how phishing, social engineering, malware and other cyber threats operate.",
    level: "INTERMEDIATE",
  },
  {
    icon: GraduationCap,
    title: "Security knowledge",
    description:
      "Build practical knowledge around digital defence, risk management and security principles.",
    level: "ALL LEVELS",
  },
];

const Education = () => {
  return (
    <section className="education-section" id="education">
      <div className="education-container">
        <div className="education-copy">
          <div className="section-eyebrow">
            <span />
            CYBERSECURITY EDUCATION
          </div>

          <h2>
            Understand security.
            <br />
            <span>Learn with confidence.</span>
          </h2>

          <p className="education-description">
            Cybersecurity knowledge should be accessible to everyone.
            Explore security topics, ask questions and develop the
            knowledge needed to navigate the digital world safely.
          </p>

          <div className="education-benefits">
            <div>
              <span className="education-benefit-icon">
                <MessageSquareText size={17} />
              </span>
              <div>
                <strong>Interactive learning</strong>
                <small>Ask questions and explore security concepts.</small>
              </div>
            </div>

            <div>
              <span className="education-benefit-icon">
                <Mic size={17} />
              </span>
              <div>
                <strong>Voice-based interaction</strong>
                <small>Ask questions and learn through spoken responses.</small>
              </div>
            </div>

            <div>
              <span className="education-benefit-icon">
                <BookOpen size={17} />
              </span>
              <div>
                <strong>Structured learning paths</strong>
                <small>Progress from fundamental to advanced topics.</small>
              </div>
            </div>
          </div>

          <a href="/education" className="button button-primary education-cta">
            Explore Education Centre
            <ArrowRight size={17} />
          </a>
        </div>

        <div className="education-visual">
          <div className="learning-window">
            <div className="learning-window-header">
              <div className="learning-brand">
                <span>
                  <Sparkles size={16} />
                </span>
                <strong>CyberGuard Learning</strong>
              </div>
              <span className="learning-status">AI LEARNING</span>
            </div>

            <div className="learning-conversation">
              <div className="learning-avatar">
                <BrainCircuit size={18} />
              </div>

              <div className="learning-message">
                <strong>CyberGuard AI Tutor</strong>
                <p>
                  Welcome! What would you like to learn about
                  cybersecurity today?
                </p>
              </div>
            </div>

            <div className="learning-question">
              <span>What is phishing?</span>
              <span className="question-arrow">
                <ArrowRight size={15} />
              </span>
            </div>

            <div className="learning-input-preview">
              <span>Ask a cybersecurity question...</span>
              <div className="learning-input-actions">
                <span title="Listen to responses">
                  <Volume2 size={17} />
                </span>
                <span title="Ask using your voice">
                  <Mic size={18} />
                </span>
              </div>
            </div>

            <div className="learning-note">
              <span>
                <ShieldCheck size={14} />
              </span>
              Learn at your own pace.
            </div>
          </div>

          <div className="education-floating-card">
            <span>
              <AudioLines size={19} />
            </span>
            <div>
              <strong>Learn your way</strong>
              <small>Text and voice interaction</small>
            </div>
          </div>
        </div>
      </div>

      <div className="learning-paths">
        <div className="learning-paths-heading">
          <span>LEARNING PATHS</span>
          <p>Build knowledge one concept at a time.</p>
        </div>

        <div className="learning-path-grid">
          {learningPaths.map((path) => {
            const Icon = path.icon;

            return (
              <article className="learning-path-card" key={path.title}>
                <div className="learning-path-icon">
                  <Icon size={21} />
                </div>

                <span className="learning-level">{path.level}</span>

                <h3>{path.title}</h3>

                <p>{path.description}</p>

                <a href="/education">
                  Explore learning path
                  <ArrowRight size={15} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
