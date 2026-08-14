import { ArrowRight, Code2, Database, LayoutGrid } from "lucide-react";

import heroImage from "../assets/AI.jpg";

const FEATURES = [
  {
    icon: Code2,
    title: "Backend Systems",
    desc: "APIs, Services, Microservices",
  },
  {
    icon: Database,
    title: "Database Design",
    desc: "Relational & NoSQL Data Modeling",
  },
  {
    icon: LayoutGrid,
    title: "Applications",
    desc: "Full-stack Web Applications",
  },
];

function GithubIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.74 2.67 1.24 3.32.95.1-.74.4-1.24.72-1.52-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.4-5.25 5.68.41.35.77 1.04.77 2.1v3.12c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V8.98h3.42v1.57h.05c.48-.9 1.64-1.85 3.38-1.85 3.62 0 4.29 2.38 4.29 5.48v6.27ZM5.32 7.41a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.54 20.45H7.1V8.98H3.54v11.47ZM22.22 0H1.78C.8 0 0 .78 0 1.74v20.52C0 23.22.8 24 1.78 24h20.44c.98 0 1.78-.78 1.78-1.74V1.74C24 .78 23.2 0 22.22 0Z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-14 grid md:grid-cols-[1fr_450px] gap-10 lg:gap-14 items-center">
      <div>
        <p className="text-brand-blue text-xs font-bold tracking-wider uppercase mb-4">
          Software Engineer
        </p>

        <h1 className="text-4xl sm:text-[46px] font-extrabold text-ink-900 leading-[1.08] mb-5 max-w-xl">
          I build practical, reliable software systems.
        </h1>

        <p className="text-ink-500 text-base leading-relaxed mb-8 max-w-lg">
          I'm Wisdom A. Avanhen, a Software Engineer focused on backend systems,
          APIs, databases, and applications. I work across the stack to turn
          requirements into practical, maintainable software.
        </p>

        <div className="flex flex-wrap items-center gap-4 mb-8">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-brand-blue hover:bg-brand-blue-dark text-white font-semibold px-5 py-3 rounded-lg transition-colors"
          >
            View My Work
            <ArrowRight size={18} />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-brand-blue text-brand-blue hover:bg-blue-50 font-semibold px-5 py-3 rounded-lg transition-colors"
          >
            Contact Me
          </a>
        </div>

        <div className="flex items-center gap-6 text-sm text-ink-700 font-medium">
          <a
            href="https://github.com/WisdomAvan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-brand-blue transition-colors"
          >
            <GithubIcon />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/wisdom-anthony-avanhen-2256a23a1/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-brand-blue transition-colors"
          >
            <LinkedinIcon />
            LinkedIn
          </a>
        </div>
      </div>

      <div className="w-full">
        <div className="w-full max-w-[320px] mx-auto rounded-2xl overflow-hidden aspect-[4/3] bg-ink-900">
          <img
            src={heroImage}
            alt="Wisdom A. Avanhen"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="max-w-[380px] mx-auto grid grid-cols-3 mt-0 border border-surface-border rounded-b-xl bg-white shadow-sm overflow-hidden">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="p-4 border-r last:border-r-0 border-surface-border"
            >
              <Icon size={18} className="text-brand-blue mb-2" />

              <p className="text-xs font-semibold text-ink-900 leading-snug">
                {title}
              </p>

              <p className="text-[11px] text-ink-400 leading-snug mt-1">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
