"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Code2,
  Compass,
  Gavel,
  GraduationCap,
  HeartPulse,
  Landmark,
  Palette,
  Search,
  Stethoscope,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";

const categories = [
  "All",
  "Technology",
  "Healthcare",
  "Engineering",
  "Business",
  "Government",
  "Creative",
  "Law",
  "Education",
];

const careerPaths = [
  {
    title: "Software Engineer",
    category: "Technology",
    icon: Code2,
    description:
      "Design, develop, test, and maintain software applications and digital products.",
    education: "B.Tech / BCA / B.Sc / MCA",
    skills: ["Programming", "Problem Solving", "Databases"],
    href: "/career-paths/software-engineer",
    popular: true,
  },
  {
    title: "Data Scientist",
    category: "Technology",
    icon: TrendingUp,
    description:
      "Use data, statistics, and technology to discover insights and solve complex problems.",
    education: "B.Tech / B.Sc / BCA / Statistics",
    skills: ["Python", "Statistics", "Machine Learning"],
    href: "/career-paths/data-scientist",
    popular: true,
  },
  {
    title: "Doctor",
    category: "Healthcare",
    icon: Stethoscope,
    description:
      "Diagnose illnesses, provide medical treatment, and help people maintain better health.",
    education: "MBBS",
    skills: ["Medical Knowledge", "Communication", "Decision Making"],
    href: "/career-paths/doctor",
    popular: true,
  },
  {
    title: "Nursing",
    category: "Healthcare",
    icon: HeartPulse,
    description:
      "Provide patient care and work closely with doctors and other healthcare professionals.",
    education: "B.Sc Nursing / GNM",
    skills: ["Patient Care", "Communication", "Clinical Skills"],
    href: "/career-paths/nursing",
    popular: false,
  },
  {
    title: "Civil Engineer",
    category: "Engineering",
    icon: Building2,
    description:
      "Plan, design, construct, and maintain buildings and infrastructure projects.",
    education: "B.Tech / Diploma in Civil Engineering",
    skills: ["Design", "Planning", "Technical Knowledge"],
    href: "/career-paths/civil-engineer",
    popular: false,
  },
  {
    title: "Mechanical Engineer",
    category: "Engineering",
    icon: Wrench,
    description:
      "Design and develop machines, mechanical systems, manufacturing processes, and products.",
    education: "B.Tech / Diploma in Mechanical",
    skills: ["CAD", "Mechanics", "Problem Solving"],
    href: "/career-paths/mechanical-engineer",
    popular: false,
  },
  {
    title: "Business Manager",
    category: "Business",
    icon: BriefcaseBusiness,
    description:
      "Manage teams, operations, projects, and business strategies within organisations.",
    education: "BBA / MBA / Management",
    skills: ["Leadership", "Strategy", "Communication"],
    href: "/career-paths/business-manager",
    popular: true,
  },
  {
    title: "Chartered Accountant",
    category: "Business",
    icon: TrendingUp,
    description:
      "Work in accounting, taxation, auditing, financial reporting, and business finance.",
    education: "CA",
    skills: ["Accounting", "Taxation", "Financial Analysis"],
    href: "/career-paths/chartered-accountant",
    popular: true,
  },
  {
    title: "Civil Services",
    category: "Government",
    icon: Landmark,
    description:
      "Build a career in public administration and contribute to government and public services.",
    education: "Bachelor's Degree + UPSC",
    skills: ["General Knowledge", "Leadership", "Analysis"],
    href: "/career-paths/civil-services",
    popular: true,
  },
  {
    title: "Graphic Designer",
    category: "Creative",
    icon: Palette,
    description:
      "Create visual designs for digital products, advertising, branding, media, and communication.",
    education: "Design Degree / Diploma / Certification",
    skills: ["Creativity", "Design Tools", "Visual Communication"],
    href: "/career-paths/graphic-designer",
    popular: false,
  },
  {
    title: "Lawyer",
    category: "Law",
    icon: Gavel,
    description:
      "Advise clients on legal matters, interpret laws, and represent individuals or organisations.",
    education: "LLB / BA LLB",
    skills: ["Legal Research", "Communication", "Critical Thinking"],
    href: "/career-paths/lawyer",
    popular: false,
  },
  {
    title: "Teacher",
    category: "Education",
    icon: GraduationCap,
    description:
      "Educate and guide students while helping them develop knowledge, skills, and confidence.",
    education: "Graduation + B.Ed",
    skills: ["Teaching", "Communication", "Subject Knowledge"],
    href: "/career-paths/teacher",
    popular: false,
  },
];

export default function CareerPathsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredCareers = useMemo(() => {
    return careerPaths.filter((career) => {
      const matchesCategory =
        selectedCategory === "All" ||
        career.category === selectedCategory;

      const query = search.toLowerCase().trim();

      const matchesSearch =
        career.title.toLowerCase().includes(query) ||
        career.category.toLowerCase().includes(query) ||
        career.skills.some((skill) =>
          skill.toLowerCase().includes(query)
        );

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  return (
    <>
   <Navbar/>
    <main className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-24">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
            <Compass size={16} />
            Explore Career Paths
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Discover a Career That Matches{" "}
            <span className="text-blue-400">
              Your Future
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            Explore different career options, understand education
            requirements, discover important skills, and find the path that
            aligns with your interests and goals.
          </p>

          {/* Search */}
          <div className="mx-auto mt-9 max-w-2xl">
            <div className="flex items-center rounded-2xl border border-white/10 bg-white p-2 shadow-2xl">
              <Search
                size={20}
                className="ml-3 shrink-0 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search career, field or skill..."
                className="w-full bg-transparent px-3 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />

              <button className="hidden rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 sm:block">
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Career Cards */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Career Library
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-950">
                {selectedCategory === "All"
                  ? "Explore Career Opportunities"
                  : `${selectedCategory} Careers`}
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Learn about education, skills, and career pathways.
              </p>
            </div>

            <p className="text-sm font-medium text-gray-500">
              {filteredCareers.length} careers found
            </p>
          </div>

          {filteredCareers.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCareers.map((career) => {
                const Icon = career.icon;

                return (
                  <div
                    key={career.title}
                    className="group relative flex flex-col rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/60"
                  >
                    {career.popular && (
                      <span className="absolute right-5 top-5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                        Popular
                      </span>
                    )}

                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={24} />
                    </div>

                    <p className="mt-6 text-xs font-bold uppercase tracking-wider text-blue-600">
                      {career.category}
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-slate-950">
                      {career.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      {career.description}
                    </p>

                    {/* Education */}
                    <div className="mt-5 rounded-xl bg-slate-50 p-4">
                      <div className="flex gap-3">
                        <GraduationCap
                          size={19}
                          className="mt-0.5 shrink-0 text-blue-600"
                        />

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Education
                          </p>

                          <p className="mt-1 text-sm font-medium text-slate-700">
                            {career.education}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="mt-5">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Key Skills
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {career.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto pt-6">
                      <Link
                        href={career.href}
                        className="flex items-center justify-between border-t border-slate-100 pt-5 text-sm font-semibold text-blue-600"
                      >
                        View Career Roadmap

                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 transition group-hover:bg-blue-600 group-hover:text-white">
                          <ArrowRight size={15} />
                        </span>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center">
              <Search
                size={35}
                className="mx-auto text-slate-300"
              />

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                No careers found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Try another career name, skill, or category.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                }}
                className="mt-5 text-sm font-semibold text-blue-600"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* How to choose */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
              Find Your Direction
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Not Sure Which Career to Choose?
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              You don&apos;t need to choose a career based only on what is
              popular. Start by understanding yourself and then explore the
              opportunities that fit you.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <ChoiceStep
              number="01"
              icon={<Users size={22} />}
              title="Know Yourself"
              description="Understand your interests, strengths, personality and preferences."
            />

            <ChoiceStep
              number="02"
              icon={<Compass size={22} />}
              title="Explore Options"
              description="Learn about different careers instead of limiting yourself to familiar choices."
            />

            <ChoiceStep
              number="03"
              icon={<GraduationCap size={22} />}
              title="Understand the Path"
              description="Check the education, courses, skills and qualifications required."
            />

            <ChoiceStep
              number="04"
              icon={<BriefcaseBusiness size={22} />}
              title="Build Your Roadmap"
              description="Create an actionable plan that connects where you are today with your career goal."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-blue-600 px-6 py-12 text-center sm:px-10 sm:py-16">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-indigo-500/30 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <Compass
                size={38}
                className="mx-auto text-blue-100"
              />

              <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
                Still Confused About Your Career?
              </h2>

              <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">
                Take the EdNexa career assessment to understand your interests
                and explore career options that better align with your goals.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                >
                  Take Career Assessment
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Talk to a Career Advisor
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

function ChoiceStep({
  number,
  icon,
  title,
  description,
}: {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          {icon}
        </div>

        <span className="text-3xl font-bold text-slate-100">
          {number}
        </span>
      </div>

      <h3 className="mt-5 text-lg font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-gray-500">
        {description}
      </p>
    </div>
  );
}