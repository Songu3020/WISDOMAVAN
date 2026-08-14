import {
  FiCode,
  FiDatabase,
  FiLayers,
} from "react-icons/fi";

const FEATURES = [
  {
    icon: FiCode,
    title: "Clean Engineering",
    description:
      "I focus on writing clean, testable, and maintainable code that is easy to understand and extend.",
  },
  {
    icon: FiDatabase,
    title: "System Thinking",
    description:
      "I consider APIs, databases, backend services, and frontend applications as parts of one complete system.",
  },
  {
    icon: FiLayers,
    title: "Practical Solutions",
    description:
      "I build solutions around real problems, balancing functionality, maintainability, and user needs.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="bg-white"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid lg:grid-cols-[1.05fr_1.4fr] gap-12 lg:gap-16">

          {/* About content */}
          <div>
            <p className="text-brand-blue text-xs font-bold tracking-wider uppercase mb-3">
              About Me
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-ink-900 leading-tight mb-5 max-w-md">
              Engineering with a focus on practical solutions.
            </h2>

            <div className="space-y-4 text-sm text-ink-700 leading-relaxed max-w-xl">
              <p>
                I approach software engineering from the perspective of the
                complete system, not just the code. I design and build APIs,
                databases, backend services, and applications while considering
                how each part works together to solve real problems.
              </p>

              <p>
                My toolkit spans Java, Python, JavaScript, TypeScript, Go,
                .NET, and Node.js, with experience across backend, frontend,
                databases, testing, and API development.
              </p>

              <p>
                I value clean, testable code, continuous learning, and building
                solutions that are practical, maintainable, and easy for others
                to understand.
              </p>
            </div>
          </div>

          {/* Feature cards */}
          <div className="grid sm:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="px-5 py-6"
              >
                <div className="w-11 h-11 rounded-full bg-blue-50 flex items-center justify-center mb-5">
                  <Icon
                    size={21}
                    className="text-brand-blue"
                    strokeWidth={1.8}
                  />
                </div>

                <h3 className="text-sm font-bold text-ink-900 mb-2">
                  {title}
                </h3>

                <p className="text-xs text-ink-500 leading-relaxed">
                  {description}
                </p>
              </article>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;