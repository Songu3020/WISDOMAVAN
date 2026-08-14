import {
  ArrowRight,
  Mail,
  Phone,
  Send,
} from "lucide-react";

function GithubIcon() {
  return (
    <svg
      width="17"
      height="17"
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
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V8.98h3.42v1.57h.05c.48-.9 1.64-1.85 3.38-1.85 3.62 0 4.29 2.38 4.29 5.48v6.27ZM5.32 7.41a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.54 20.45H7.1V8.98H3.54v11.47ZM22.22 0H1.78C.8 0 0 .78 0 1.74v20.52C0 23.22.8 24 1.78 24h20.44c.98 0 1.78-.78 1.78-1.74V1.74C24 .78 23.2 0 22.22 0Z" />
    </svg>
  );
}

const CONTACTS = [
  {
    icon: Mail,
    label: "Email",
    value: "wisdomavanhenn54113@gmail.com",
    href: "mailto:wisdomavanhenn54113@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+234 806 712 6750",
    href: "tel:+2348067126750",
  },
];

export default function ContactCTA() {
  return (
    <section
      id="contact"
      className="border-t border-surface-border bg-white"
    >
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="overflow-hidden rounded-xl border border-surface-border bg-white shadow-sm">
          <div className="grid items-center lg:grid-cols-[1.2fr_auto_1fr]">

            
            <div className="flex gap-4 p-6 sm:p-7">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-50">
                <Send
                  size={19}
                  className="text-brand-blue"
                  strokeWidth={1.8}
                />
              </div>

              <div>
                <h2 className="mb-1 text-lg font-bold text-ink-900 sm:text-xl">
                  Let's build something meaningful.
                </h2>

                <p className="max-w-md text-xs leading-relaxed text-ink-500 sm:text-sm">
                  I'm open to Software Engineering opportunities, meaningful
                  collaborations, and opportunities to contribute to strong
                  engineering teams.
                </p>
              </div>
            </div>

          
            <div className="px-6 py-5 lg:border-x lg:px-8 lg:py-0">
              <a
                href="mailto:wisdomavanhenn54113@gmail.com"
                className="inline-flex min-w-[140px] w-full items-center justify-center gap-2 rounded-lg bg-brand-blue px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark lg:w-auto"
              >
                Let's Talk
                <ArrowRight size={17} />
              </a>
            </div>

            
            <div className="border-t border-surface-border p-6 sm:p-7 lg:border-t-0">
              <div className="space-y-3">

                
                {CONTACTS.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-3 text-xs text-ink-700 transition-colors hover:text-brand-blue"
                  >
                    <Icon
                      size={16}
                      className="shrink-0 text-ink-700"
                      strokeWidth={1.8}
                    />

                    <span className="truncate">
                      {value}
                    </span>
                  </a>
                ))}

                
                <a
                  href="https://github.com/WisdomAvan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-xs text-ink-700 transition-colors hover:text-brand-blue"
                >
                  <GithubIcon />

                  <span className="truncate">
                    github.com/WisdomAvan
                  </span>
                </a>

              
                <a
                  href="https://www.linkedin.com/in/wisdom-anthony-avanhen-2256a23a1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-xs text-ink-700 transition-colors hover:text-brand-blue"
                >
                  <LinkedinIcon />

                  <span className="truncate">
                    linkedin.com/in/wisdom-anthony-avanhen
                  </span>
                </a>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}