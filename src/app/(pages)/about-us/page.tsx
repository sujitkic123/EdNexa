import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Compass,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Map,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";

const values = [
  {
    icon: Target,
    title: "Career Clarity",
    description:
      "We help students understand their options and make informed decisions about education, skills, and careers.",
  },
  {
    icon: HeartHandshake,
    title: "Student First",
    description:
      "Every student has different interests and goals. Our guidance is designed around the individual.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Guidance",
    description:
      "We focus on clear, practical, and responsible career information students and parents can understand.",
  },
  {
    icon: Lightbulb,
    title: "Practical Direction",
    description:
      "We turn career goals into actionable steps covering education, courses, skills, and future opportunities.",
  },
];

const steps = [
  {
    icon: BrainCircuit,
    number: "01",
    title: "Understand Yourself",
    description:
      "Identify your interests, strengths, preferences, and career aspirations.",
  },
  {
    icon: Compass,
    number: "02",
    title: "Explore Careers",
    description:
      "Discover career options that align with your interests and future goals.",
  },
  {
    icon: Map,
    number: "03",
    title: "Build Your Roadmap",
    description:
      "Understand the education, courses, skills, and milestones required.",
  },
  {
    icon: GraduationCap,
    number: "04",
    title: "Move Forward",
    description:
      "Follow your roadmap and take meaningful steps towards your career goal.",
  },
];

export default function AboutPage() {
  return (
    <>
   <Navbar/>
    <main className="overflow-hidden bg-white">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-24 lg:py-28">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
              <Sparkles size={16} />
              About EdNexa
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Helping Students Turn Career{" "}
              <span className="text-blue-400">Confusion Into Clarity</span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
              EdNexa is a career guidance platform designed to help students
              discover suitable career opportunities, understand their
              strengths, and build a clear roadmap for their future.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/career-paths"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                Explore Career Map
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Talk to Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHO WE ARE ================= */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Left */}
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
              Who We Are
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Your Partner in Building a{" "}
              <span className="text-blue-600">Better Future</span>
            </h2>

            <p className="mt-6 text-base leading-7 text-gray-600">
              Choosing a career is one of the most important decisions in a
              student&apos;s life. With thousands of courses, colleges, skills,
              and career options available, finding the right direction can
              often feel complicated.
            </p>

            <p className="mt-4 text-base leading-7 text-gray-600">
              EdNexa simplifies this journey by bringing career discovery,
              assessments, personalised roadmaps, course guidance, and
              counselling together in one place.
            </p>

            <div className="mt-7 space-y-3">
              {[
                "Discover career opportunities",
                "Understand interests and strengths",
                "Get personalised career roadmaps",
                "Find relevant courses and skills",
                "Make informed career decisions",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-slate-700"
                >
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-green-500"
                  />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <div className="rounded-3xl bg-white p-7 shadow-xl shadow-slate-200/60">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  <Map size={27} />
                </div>

                <p className="mt-6 text-sm font-semibold text-blue-600">
                  YOUR CAREER JOURNEY
                </p>

                <h3 className="mt-2 text-2xl font-bold text-slate-950">
                  From “What should I do?” to “I know my next step.”
                </h3>

                <div className="mt-7 space-y-3">
                  {[
                    {
                      title: "Discover",
                      text: "Understand yourself and explore possibilities.",
                    },
                    {
                      title: "Decide",
                      text: "Compare options and choose your direction.",
                    },
                    {
                      title: "Plan",
                      text: "Build your personalised career roadmap.",
                    },
                    {
                      title: "Grow",
                      text: "Develop skills and move towards your goal.",
                    },
                  ].map((item, index) => (
                    <div
                      key={item.title}
                      className="flex items-center gap-4 rounded-xl border border-slate-100 p-4"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-600">
                        {index + 1}
                      </div>

                      <div>
                        <p className="font-semibold text-slate-900">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-sm text-gray-500">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-7 -z-10 h-40 w-40 rounded-full bg-blue-100 blur-3xl" />
          </div>
        </div>
      </section>

      {/* ================= MISSION + VISION ================= */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Mission */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Target size={26} />
              </div>

              <p className="mt-7 text-sm font-bold uppercase tracking-wider text-blue-600">
                Our Mission
              </p>

              <h2 className="mt-3 text-3xl font-bold text-slate-950">
                Make Career Guidance Simple and Accessible
              </h2>

              <p className="mt-5 leading-7 text-gray-600">
                Our mission is to help students make better career decisions by
                providing structured guidance, useful career information, and
                actionable roadmaps that connect education with future career
                opportunities.
              </p>
            </div>

            {/* Vision */}
            <div className="rounded-3xl bg-blue-600 p-7 text-white sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <BookOpen size={26} />
              </div>

              <p className="mt-7 text-sm font-bold uppercase tracking-wider text-blue-100">
                Our Vision
              </p>

              <h2 className="mt-3 text-3xl font-bold">
                Every Student Deserves Career Clarity
              </h2>

              <p className="mt-5 leading-7 text-blue-100">
                We envision a future where students can confidently understand
                their opportunities, make informed choices, and access the
                guidance they need to build meaningful and successful careers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= VALUES ================= */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
              What We Believe
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Our Core Values
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
              Our approach to career guidance is built around clarity,
              responsibility, personalisation, and practical action.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/60"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-950">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= HOW WE HELP ================= */}
      <section className="bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-400">
              How EdNexa Helps
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              A Clear Path From Discovery to Action
            </h2>

            <p className="mt-4 leading-7 text-slate-400">
              We simplify career planning into clear and manageable steps.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
                      <Icon size={22} />
                    </div>

                    <span className="text-3xl font-bold text-white/10">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= WHO IT IS FOR ================= */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Who We Help
              </p>

              <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">
                Guidance for Every Stage of Your Journey
              </h2>

              <p className="mt-5 leading-7 text-gray-600">
                EdNexa is designed to support students and families at
                important education and career decision points.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Class 9–10 Students", "Explore streams and future careers."],
                [
                  "Class 11–12 Students",
                  "Understand courses and career options.",
                ],
                [
                  "College Students",
                  "Plan skills, specialisations, and careers.",
                ],
                [
                  "Parents",
                  "Understand options and support better decisions.",
                ],
              ].map(([title, description]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <Users size={22} className="text-blue-600" />

                  <h3 className="mt-4 font-bold text-slate-900">{title}</h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-blue-600 px-6 py-12 text-center sm:px-10 sm:py-16">
            <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-indigo-400/20 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <GraduationCap
                size={38}
                className="mx-auto text-blue-100"
              />

              <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
                Your Future Starts With the Right Direction
              </h2>

              <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">
                Explore your options, understand your strengths, and build a
                clear career roadmap with EdNexa.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/contact-us"

                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                >
                  Start Career Assessment
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer/>
     </>
  );
}