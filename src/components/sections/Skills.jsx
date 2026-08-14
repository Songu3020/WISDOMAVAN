import {
  Code2,
  Server,
  Monitor,
  Database,
  ShieldCheck,
  Wrench,
  ArrowRight,
} from "lucide-react";

import { skillGroups } from "../../data/skills";

const ICONS = {
  code: Code2,
  backend: Server,
  frontend: Monitor,
  database: Database,
  testing: ShieldCheck,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-surface-border bg-surface-alt"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        {/* Section heading */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-8">
          <div>
            <p className="text-brand-blue text-xs font-bold tracking-wider uppercase mb-3">
              Skills & Technologies
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-ink-900">
              Tools I use to build software.
            </h2>
          </div>

          <a
            href="#"
            className="inline-flex items-center gap-2 text-xs font-semibold text-brand-blue hover:text-brand-blue-dark transition-colors shrink-0"
          >
            View all technologies
            <ArrowRight size={15} />
          </a>
        </div>

        {/* Skill groups */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-y border-surface-border">
          {skillGroups.map((group) => {
            const Icon = ICONS[group.icon];

            return (
              <article
                key={group.title}
                className="px-5 py-6 border-b md:border-b-0 border-r last:border-r-0 border-surface-border"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <Icon
                      size={16}
                      className="text-brand-blue"
                      strokeWidth={1.8}
                    />
                  </div>

                  <h3 className="text-xs font-bold text-ink-900">
                    {group.title}
                  </h3>
                </div>

                <ul className="space-y-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-xs text-ink-700 leading-relaxed"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}