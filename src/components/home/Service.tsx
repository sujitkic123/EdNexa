import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  BriefcaseBusiness,
  Compass,
  GraduationCap,
  Map,
  Route,
} from "lucide-react";

const services = [
  {
    icon: Compass,
    title: "Career Discovery",
    description:
      "Explore career options based on your interests, strengths, education, and future goals.",
    href: "/career-paths",
  },
  {
    icon: Map,
    title: "Personalised Career Map",
    description:
      "Get a clear career map showing what to study, which skills to build, and the steps needed to reach your goal.",
       href: "/career-paths",

  },
  {
    icon: BrainCircuit,
    title: "Career Assessment",
    description:
      "Understand your interests, abilities, and preferences to discover career paths that may be right for you.",
       href: "/career-paths",

  },
  {
    icon: GraduationCap,
    title: "Course Guidance",
    description:
      "Discover suitable courses, certifications, and learning paths that can help you prepare for your chosen career.",
        href: "/career-paths",

  },
  {
    icon: Route,
    title: "Career Roadmaps",
    description:
      "Follow step-by-step roadmaps covering education, skills, experience, and milestones for different careers.",
       href: "/career-paths",

  },
  {
    icon: BriefcaseBusiness,
    title: "Skill & Job Guidance",
    description:
      "Learn which skills employers look for and understand how to prepare yourself for future career opportunities.",
        href: "/career-paths",

  },
];

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">
      {/* Background decoration */}
      <div className="absolute left-0 top-0 -z-0 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="absolute bottom-0 right-0 -z-0 h-72 w-72 rounded-full bg-indigo-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
            Our Services
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Everything You Need to Build Your{" "}
            <span className="text-blue-600">Career</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            From discovering the right career to building the skills you need,
            EdNexa helps you make informed decisions at every stage of your
            career journey.
          </p>
        </div>

        {/* Services */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group relative rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/60"
              >
                {/* Number */}
                <span className="absolute right-6 top-6 text-sm font-bold text-slate-200">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Icon */}
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={26} strokeWidth={1.8} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-6 text-gray-500">
                  {service.description}
                </p>

                {/* Link */}
                <Link
                  href={service.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-all hover:gap-3"
                >
                  Learn More
                  <ArrowRight size={16} />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl bg-slate-950 px-6 py-8 text-center sm:px-10 lg:flex-row lg:text-left">
          <div>
            <p className="text-sm font-semibold text-blue-400">
              Not sure where to begin?
            </p>

            <h3 className="mt-2 text-2xl font-bold text-white">
              Start building your career map today.
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Discover career paths that match your interests and goals.
            </p>
          </div>

          <Link
            href="/career-paths"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            Create My Career Map
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}