"use client";
import Link from "next/link";

import { ArrowRight, GraduationCap } from "lucide-react";
import { useMemo, useState } from "react";

interface Career {
  id: number;
  title: string;
  category: string;
  description: string;
  salary: string;
  demand: "High" | "Medium" | "Low";
  icon: string;
}

const careers: Career[] = [
  {
    id: 1,
    title: "Software Engineer",
    category: "Technology",
    description: "Build websites, apps, and software.",
    salary: "₹6 - ₹20 LPA",
    demand: "High",
    icon: "💻",
  },
  {
    id: 2,
    title: "Doctor",
    category: "Medical",
    description: "Treat patients and improve healthcare.",
    salary: "₹8 - ₹30 LPA",
    demand: "High",
    icon: "🩺",
  },
  {
    id: 3,
    title: "Teacher",
    category: "Education",
    description: "Teach and guide students.",
    salary: "₹3 - ₹10 LPA",
    demand: "High",
    icon: "📚",
  },
  {
    id: 4,
    title: "Lawyer",
    category: "Law",
    description: "Provide legal advice and represent clients.",
    salary: "₹5 - ₹25 LPA",
    demand: "Medium",
    icon: "⚖️",
  },
  {
    id: 5,
    title: "Civil Engineer",
    category: "Engineering",
    description: "Design buildings, roads, and bridges.",
    salary: "₹4 - ₹15 LPA",
    demand: "Medium",
    icon: "🏗️",
  },
  {
    id: 6,
    title: "Digital Marketer",
    category: "Marketing",
    description: "Promote businesses online.",
    salary: "₹4 - ₹12 LPA",
    demand: "High",
    icon: "📱",
  },
];

export default function CareerGuidancePage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = [
    "All",
    ...new Set(careers.map((career) => career.category)),
  ];

  const filteredCareers = useMemo(() => {
    return careers.filter((career) => {
      const matchCategory =
        category === "All" || career.category === category;

      const matchSearch =
        career.title.toLowerCase().includes(search.toLowerCase()) ||
        career.description.toLowerCase().includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [category, search]);

  const demandColor = (demand: string) => {
    switch (demand) {
      case "High":
        return "bg-green-100 text-green-700";
      case "Medium":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-red-100 text-red-700";
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 py-12 px-5">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-slate-900">
            Career Guidance
          </h1>

          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
            Explore different career options and choose the best path for your
            future.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="bg-white rounded-xl shadow p-5 mb-8 flex flex-col md:flex-row gap-4 justify-between">
          

          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`px-4 py-2 rounded-lg transition ${
                  category === item
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <p className="mb-6 text-slate-600">
          {filteredCareers.length} Career
          {filteredCareers.length > 1 ? "s" : ""} Found
        </p>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCareers.map((career) => (
            <div
              key={career.id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition p-6"
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-4xl">{career.icon}</div>

                  <h2 className="text-xl font-semibold mt-3">
                    {career.title}
                  </h2>

                  <p className="text-sm text-slate-500">
                    {career.category}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${demandColor(
                    career.demand
                  )}`}
                >
                  {career.demand}
                </span>
              </div>

              <p className="text-slate-600 mt-4">
                {career.description}
              </p>

              <div className="mt-5 flex justify-between items-center">
                <div>
                  <p className="text-xs text-slate-500">Average Salary</p>
                  <p className="font-semibold">{career.salary}</p>
                </div>

                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty */}
        {filteredCareers.length === 0 && (
          <div className="bg-white rounded-xl shadow p-12 text-center mt-8">
            <h3 className="text-2xl font-semibold">No Career Found</h3>
            <p className="text-slate-500 mt-2">
              Try another search or category.
            </p>
          </div>
        )}

        {/* Bottom Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-14">
          <div className="bg-white rounded-xl shadow p-6 text-center">
            <div className="text-4xl">🎯</div>
            <h3 className="font-semibold mt-3">Career Assessment</h3>
            <p className="text-slate-500 mt-2">
              Know your interests and strengths.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6 text-center">
            <div className="text-4xl">📈</div>
            <h3 className="font-semibold mt-3">Career Planning</h3>
            <p className="text-slate-500 mt-2">
              Plan your future with confidence.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6 text-center">
            <div className="text-4xl">🤝</div>
            <h3 className="font-semibold mt-3">Expert Guidance</h3>
            <p className="text-slate-500 mt-2">
              Connect with experienced career mentors.
            </p>
          </div>
        </div>
      </div>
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
    </section>
  );
}