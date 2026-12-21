
import { ArrowUpRight, ShieldCheck } from "lucide-react";

const Navbar = () => {
  return (
    <header className="navbar">
      <a href="/" className="brand">
        <span className="brand-icon">
          <ShieldCheck size={23} strokeWidth={2.2} />
        </span>
        <span className="brand-name">
          CyberGuard<span> NG</span>
        </span>
      </a>

      <nav className="nav-links">
        <a href="#features">Protection</a>
        <a href="#how-it-works">How it works</a>
        <a href="#education">Education</a>
        <a href="#about">About us</a>
      </nav>

      <div className="nav-actions">
        <a href="/login" className="nav-login">
          Log in
        </a>
        <a href="/register" className="button button-primary nav-cta">
          Get started
          <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  );
};

export default Navbar;
