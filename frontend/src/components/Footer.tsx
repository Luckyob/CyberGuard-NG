
import {
  ArrowUpRight,
  Github,
  Linkedin,
  ShieldCheck,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="site-footer" id="about">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a href="/" className="brand footer-brand">
              <span className="brand-icon">
                <ShieldCheck size={23} strokeWidth={2.2} />
              </span>

              <span className="brand-name">
                CyberGuard<span> NG</span>
              </span>
            </a>

            <p className="footer-description">
              Making digital security more accessible through practical
              protection tools, threat awareness and cybersecurity education.
            </p>

            <div className="footer-socials">
              <a
                href="https://github.com/Luckyob/CyberGuard-NG"
                target="_blank"
                rel="noreferrer"
                aria-label="CyberGuard NG GitHub repository"
              >
                <Github size={17} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
            </div>
          </div>

          <div className="footer-links-column">
            <h3>Platform</h3>
            <a href="#features">Protection tools</a>
            <a href="#education">Education Centre</a>
            <a href="#how-it-works">How it works</a>
          </div>

          <div className="footer-links-column">
            <h3>Account</h3>
            <a href="/login">Log in</a>
            <a href="/register">Create an account</a>
          </div>

          <div className="footer-links-column">
            <h3>Explore</h3>
            <a href="#about">About CyberGuard NG</a>
            <a href="https://github.com/Luckyob/CyberGuard-NG" target="_blank" rel="noreferrer">
              Project repository <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} CyberGuard NG. All rights reserved.
          </p>

          <p>
            Built to make digital security more accessible.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
