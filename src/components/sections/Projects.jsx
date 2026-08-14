import { ExternalLink, ArrowRight } from "lucide-react";
import { projects } from "../../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="border-t border-surface-border bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-8">
          <div>
            <p className="text-brand-blue text-xs font-bold tracking-wider uppercase mb-3">
              Selected Projects
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-ink-900">
              Things I've built.
            </h2>
          </div>

          {/* View all projects */}
          <a
            href="https://github.com/WisdomAvan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-brand-blue hover:text-brand-blue-dark transition-colors shrink-0"
          >
            View all projects
            <ArrowRight size={15} />
          </a>
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-surface-border">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group min-h-[190px] border-r border-b border-surface-border hover:bg-slate-50 transition-colors"
            >
              {/* Clickable project content */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full p-4"
                aria-label={`View ${project.title} on GitHub`}
              >
                {/* Top row */}
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <span className="text-xs font-bold text-brand-blue">
                      {project.id}
                    </span>

                    <div className="mt-1">
                      <span className="text-[10px] text-ink-500">
                        {project.category}
                      </span>

                      <span className="text-[10px] text-ink-400 mx-1">/</span>

                      <span className="text-[10px] text-ink-500">
                        {project.stack}
                      </span>
                    </div>
                  </div>

                  {/* Project arrow */}
                  <span
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-ink-700 group-hover:bg-blue-50 group-hover:text-brand-blue transition-colors"
                    aria-hidden="true"
                  >
                    <ExternalLink size={16} />
                  </span>
                </div>

                {/* Project title */}
                <h3 className="text-sm font-bold text-ink-900 mb-2">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-ink-500 leading-relaxed">
                  {project.description}
                </p>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
