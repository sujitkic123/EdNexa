import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  GraduationCap,
  Map,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />
        <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-indigo-100/60 blur-3xl" />
      </div>

      <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
        {/* Left Content */}
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
            <Sparkles size={16} />
            Build a career you&apos;ll love
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Confused About Your{" "}
            <span className="text-blue-600">Career?</span>
            <br />
            Find Your Right Path.
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
            Explore career options, understand what to study, discover the
            skills you need, and follow a clear roadmap from education to your
            dream career.
          </p>

          {/* Points */}
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {[
              "Personalised Career Map",
              "Step-by-Step Roadmaps",
              "Expert Guidance",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm font-medium text-gray-700"
              >
                <CheckCircle2 size={17} className="text-green-500" />
                {item}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/career-paths"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Find My Career
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/career-paths"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
            >
              <Compass size={18} />
              Explore Careers
            </Link>
          </div>

          {/* Trust */}
          <div className="mt-8 flex items-center gap-3">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-xs font-semibold text-slate-600"
                >
                  {item}
                </div>
              ))}
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-900">
                Join thousands of students
              </p>
              <p className="text-xs text-gray-500">
                Discover your career direction today
              </p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          {/* Main Card */}
          <div className="relative rounded-[2rem] border border-gray-100 bg-white p-5 shadow-2xl shadow-slate-200/60 sm:p-7">
            {/* Card Header */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Your Career Journey
                </p>
                <h2 className="mt-1 text-xl font-bold text-gray-900">
                  Build Your Career Map
                </h2>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Map size={22} />
              </div>
            </div>

            {/* Journey */}
            <div className="space-y-4">
              <CareerStep
                icon={<GraduationCap size={20} />}
                number="01"
                title="Tell Us About Yourself"
                description="Choose your class, interests and goals."
                active
              />

              <CareerStep
                icon={<Compass size={20} />}
                number="02"
                title="Discover Career Options"
                description="Find careers that match your interests."
              />

              <CareerStep
                icon={<Map size={20} />}
                number="03"
                title="Get Your Roadmap"
                description="Know what to study and which skills to learn."
              />

              <CareerStep
                icon={<Target size={20} />}
                number="04"
                title="Reach Your Goal"
                description="Follow your plan and build your future."
              />
            </div>

            {/* Progress */}
            <div className="mt-6 rounded-2xl bg-slate-50 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  Career Journey
                </span>
                <span className="text-sm font-semibold text-blue-600">
                  Start Now
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-gray-200">
                <div className="h-full w-1/4 rounded-full bg-blue-600" />
              </div>
            </div>
          </div>

          {/* Floating Card */}
          <div className="absolute -bottom-6 -left-4 hidden items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:flex lg:-left-10">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <Users size={21} />
            </div>

            <div>
              <p className="text-sm font-bold text-gray-900">
                Career Guidance
              </p>
              <p className="text-xs text-gray-500">
                For school & college students
              </p>
            </div>
          </div>

          {/* Decorative dots */}
          <div className="absolute -right-5 -top-5 -z-10 grid grid-cols-4 gap-2 opacity-30">
            {Array.from({ length: 16 }).map((_, index) => (
              <div
                key={index}
                className="h-1.5 w-1.5 rounded-full bg-blue-600"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface CareerStepProps {
  icon: React.ReactNode;
  number: string;
  title: string;
  description: string;
  active?: boolean;
}

function CareerStep({
  icon,
  number,
  title,
  description,
  active = false,
}: CareerStepProps) {
  return (
    <div
      className={`flex items-center gap-4 rounded-2xl border p-4 transition ${
        active
          ? "border-blue-100 bg-blue-50/70"
          : "border-gray-100 bg-white hover:border-blue-100 hover:bg-blue-50/30"
      }`}
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
          active
            ? "bg-blue-600 text-white"
            : "bg-slate-100 text-slate-600"
        }`}
      >
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-blue-600">{number}</span>
          <h3 className="font-semibold text-gray-900">{title}</h3>
        </div>

        <p className="mt-1 text-sm leading-5 text-gray-500">
          {description}
        </p>
      </div>
    </div>
  );
}