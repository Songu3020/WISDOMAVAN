const FOOTER_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-surface-border bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* Brand */}
          <div>
            <a
              href="#"
              className="text-lg font-bold text-ink-900"
            >
              Wisdom<span className="text-brand-blue">.</span>
            </a>

            <p className="text-xs text-ink-500 mt-1">
              Software Engineer
            </p>
          </div>

          {/* Navigation */}
          <nav>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs font-medium text-ink-500 hover:text-brand-blue transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom row */}
        <div className="border-t border-surface-border mt-7 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-[11px] text-ink-400">
            © {new Date().getFullYear()} Wisdom A. Avanhen. All rights reserved.
          </p>

          <p className="text-[11px] text-ink-400">
            Built with React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}