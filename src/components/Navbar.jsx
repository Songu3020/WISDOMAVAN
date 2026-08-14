import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
  { label: "Skills", to: "/skills" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-surface-border">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 h-16">

        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-ink-900">
          Wisdom Anthony Avanhen<span className="text-brand-blue">.</span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8 text-sm text-ink-700 font-medium">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                to={link.to}
                className="hover:text-brand-blue transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Let's Talk */}
        <Link
          to="/contact"
          className="hidden md:inline-flex items-center gap-1.5 bg-brand-blue hover:bg-brand-blue-dark text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
        >
          Let's Talk
          <ArrowRight size={16} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-ink-900"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {open && (
        <div className="md:hidden border-t border-surface-border bg-white px-5 pb-5 pt-2">
          <ul className="flex flex-col gap-4 text-sm font-medium text-ink-700">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="block hover:text-brand-blue transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex items-center justify-center gap-1.5 w-full bg-brand-blue text-white text-sm font-semibold px-4 py-2.5 rounded-lg"
          >
            Let's Talk
            <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </header>
  );
}