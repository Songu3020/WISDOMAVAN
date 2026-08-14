import { BriefcaseBusiness, GraduationCap } from "lucide-react";

import { experience } from "../../data/experience";
import { education } from "../../data/education";

function TimelineIcon({ type }) {
  const Icon = type === "education" ? GraduationCap : BriefcaseBusiness;

  return (
    <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
      <Icon
        size={17}
        className="text-brand-blue"
        strokeWidth={1.8}
      />
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-surface-border bg-white"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">

          {/* EXPERIENCE */}
          <div>
            <p className="text-brand-blue text-xs font-bold tracking-wider uppercase mb-6">
              Experience
            </p>

            <div className="space-y-7">
              {experience.map((item) => (
                <article
                  key={`${item.role}-${item.company}`}
                  className="flex gap-4"
                >
                  <TimelineIcon type="experience" />

                  <div className="flex-1 pb-6 border-b border-surface-border last:border-b-0">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1">
                      <h3 className="text-sm font-bold text-ink-900">
                        {item.role}
                      </h3>

                      <span className="text-[10px] font-semibold text-brand-blue whitespace-nowrap">
                        {item.period}
                      </span>
                    </div>

                    <p className="text-xs font-medium text-ink-700 mb-2">
                      {item.company}
                    </p>

                    <p className="text-xs text-ink-500 leading-relaxed max-w-xl">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* EDUCATION */}
          <div>
            <p className="text-brand-blue text-xs font-bold tracking-wider uppercase mb-6">
              Education
            </p>

            <div>
              {education.map((item) => (
                <article
                  key={`${item.degree}-${item.institution}`}
                  className="flex gap-4 py-5 first:pt-0 border-b border-surface-border last:border-b-0"
                >
                  <TimelineIcon type="education" />

                  <div>
                    <h3 className="text-sm font-bold text-ink-900">
                      {item.degree}
                    </h3>

                    <p className="text-xs font-medium text-ink-700 mt-1">
                      {item.institution}
                    </p>

                    <p className="text-[10px] text-ink-500 mt-1">
                      {item.period}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}