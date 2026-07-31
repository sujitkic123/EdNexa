"use client";

import {  useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Calendar,
  ChevronDown,
  ChevronRight,
  Clock,
  Code2,
  Compass,
  GraduationCap,
  Palette,
  Rocket,
  Users,
  Target,
  Sparkles,
  Trophy,
  Star,
} from "lucide-react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";





// Class-wise roadmap data
const classRoadmap = [
  {
    class: "Class 1",
    focus: "Discover interests",
    activities: [
      "Learn about different professions (doctor, teacher, police, farmer, engineer, artist, pilot)",
      "Develop curiosity through stories and activities",
    ],
    icon: Sparkles,
    color: "bg-pink-50 border-pink-200 text-pink-700",
    emoji: "🌟",
  },
  {
    class: "Class 2",
    focus: "Creativity & communication",
    activities: [
      "Drawing, music, storytelling, reading",
      "Teamwork and basic computer usage",
    ],
    icon: Palette,
    color: "bg-purple-50 border-purple-200 text-purple-700",
    emoji: "🎨",
  },
  {
    class: "Class 3",
    focus: "Skills development",
    activities: [
      "Public speaking, sports, science experiments",
      "Coding games (Scratch Jr.)",
      "Environmental awareness",
    ],
    icon: Trophy,
    color: "bg-blue-50 border-blue-200 text-blue-700",
    emoji: "🏆",
  },
  {
    class: "Class 4",
    focus: "Explore talents",
    activities: [
      "Participate in competitions, art, dance",
      "Robotics clubs, quizzes, sports",
      "Reading habits development",
    ],
    icon: Star,
    color: "bg-indigo-50 border-indigo-200 text-indigo-700",
    emoji: "⭐",
  },
  {
    class: "Class 5",
    focus: "Career exposure",
    activities: [
      "Learn about careers in healthcare, technology, business",
      "Explore defence, agriculture, government, media, and entrepreneurship",
    ],
    icon: Compass,
    color: "bg-cyan-50 border-cyan-200 text-cyan-700",
    emoji: "🧭",
  },
  {
    class: "Class 6",
    focus: "Foundation skills",
    activities: [
      "Coding (Scratch/Python basics)",
      "Financial literacy, leadership, communication",
      "STEM projects",
    ],
    icon: Code2,
    color: "bg-emerald-50 border-emerald-200 text-emerald-700",
    emoji: "💻",
  },
  {
    class: "Class 7",
    focus: "Interest identification",
    activities: [
      "Aptitude activities, personality development",
      "Olympiads, AI basics, design thinking",
    ],
    icon: Target,
    color: "bg-teal-50 border-teal-200 text-teal-700",
    emoji: "🎯",
  },
  {
    class: "Class 8",
    focus: "Career exploration",
    activities: [
      "Attend career seminars",
      "Understand streams (Science, Commerce, Arts)",
      "Project-based learning",
    ],
    icon: BookOpen,
    color: "bg-orange-50 border-orange-200 text-orange-700",
    emoji: "📖",
  },
  {
    class: "Class 9",
    focus: "Stream preparation",
    activities: [
      "Assess strengths, aptitude tests",
      "Career counselling",
      "Subject selection planning",
    ],
    icon: Users,
    color: "bg-amber-50 border-amber-200 text-amber-700",
    emoji: "👥",
  },
  {
    class: "Class 10",
    focus: "Stream selection",
    activities: [
      "Choose Science, Commerce, Arts, or Vocational",
      "Based on aptitude, interests, and future goals",
    ],
    icon: Compass,
    color: "bg-yellow-50 border-yellow-200 text-yellow-700",
    emoji: "🧭",
  },
  {
    class: "Class 11",
    focus: "Career preparation",
    activities: [
      "Competitive exam planning, internships",
      "Certifications, portfolio building",
      "Communication skills development",
    ],
    icon: Rocket,
    color: "bg-red-50 border-red-200 text-red-700",
    emoji: "🚀",
  },
  {
    class: "Class 12",
    focus: "Higher education planning",
    activities: [
      "College admissions, entrance exams",
      "Scholarships, resume building",
      "Interview preparation, career roadmap",
    ],
    icon: GraduationCap,
    color: "bg-violet-50 border-violet-200 text-violet-700",
    emoji: "🎓",
  },
];

// Career options after Class 12
const careerOptionsAfter12 = {
  "Science (PCM)": [
    "Engineering",
    "Architecture",
    "Data Science",
    "Artificial Intelligence",
    "Robotics",
    "Defence Services",
    "Merchant Navy",
    "Commercial Pilot",
    "Research Scientist",
  ],
  "Science (PCB)": [
    "MBBS",
    "BDS",
    "BAMS",
    "BHMS",
    "Veterinary Science",
    "Nursing",
    "Pharmacy",
    "Biotechnology",
    "Physiotherapy",
  ],
  "Commerce": [
    "Chartered Accountant (CA)",
    "Company Secretary (CS)",
    "Cost & Management Accountant (CMA)",
    "B.Com",
    "BBA",
    "MBA",
    "Banking",
    "Financial Analyst",
    "Investment Banking",
  ],
  "Arts/Humanities": [
    "UPSC & Civil Services",
    "Law (LLB)",
    "Journalism",
    "Psychology",
    "Sociology",
    "Political Science",
    "Social Work",
    "Hotel Management",
    "Fashion Design",
  ],
  "Vocational & Skill-Based": [
    "Graphic Design",
    "UI/UX Design",
    "Animation",
    "Digital Marketing",
    "Video Editing",
    "Photography",
    "Web Development",
    "App Development",
    "Electrician",
    "Automobile Technician",
  ],
};


export default function CareerPathsPage() {
  const [expandedClass, setExpandedClass] = useState<number | null>(null);

  // Group class roadmap into stages
  const stageGroups = [
    { name: "Foundation Stage (Classes 1-5)", start: 0, end: 4, color: "from-blue-200 to-blue-600" },
    { name: "Exploration Stage (Classes 6-8)", start: 5, end: 7, color: "from-emerald-200 to-emerald-600" },
    { name: "Decision Stage (Classes 9-10)", start: 8, end: 9, color: "from-amber-200 to-amber-600" },
    { name: "Preparation Stage (Classes 11-12)", start: 10, end: 11, color: "from-rose-200 to-rose-600" },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-white">
        {/* Hero Section */}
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

            
          </div>
        </section>

        {/* Class-wise Career Roadmap Section */}
        <section className="py-16 bg-gradient-to-b from-blue-50/30 to-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                <Calendar size={16} />
                Student Roadmap
              </div>
              <h2 className="mt-4 text-3xl font-bold text-slate-950 sm:text-4xl">
                Class-Wise Career Roadmap
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                A structured journey from curiosity to career readiness.
                <span className="block text-sm text-blue-600 mt-2">
                  Focus: Exploration → Skill-building → Career selection → Preparation
                </span>
              </p>
            </div>

            {/* Stage-based display */}
            <div className="space-y-8">
              {stageGroups.map((stage, stageIndex) => (
                <div key={stageIndex} className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`h-1 flex-1 bg-gradient-to-r ${stage.color} rounded-full`} />
                    <h3 className="text-lg font-bold text-slate-700 whitespace-nowrap px-4">
                      {stage.name}
                    </h3>
                    <div className={`h-1 flex-1 bg-gradient-to-r ${stage.color} rounded-full`} />
                  </div>
                  
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {classRoadmap.slice(stage.start, stage.end + 1).map((item, idx) => {
                      const Icon = item.icon;
                      const isExpanded = expandedClass === stage.start + idx;
                      const actualIndex = stage.start + idx;
                      
                      return (
                        <div
                          key={idx}
                          className={`rounded-2xl border p-5 transition-all duration-300 cursor-pointer hover:shadow-lg ${item.color}`}
                          onClick={() => setExpandedClass(isExpanded ? null : actualIndex)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="text-2xl">{item.emoji}</div>
                              <div>
                                <p className="text-xs font-bold uppercase tracking-wider opacity-70">
                                  {item.class}
                                </p>
                                <p className="font-semibold text-slate-900">
                                  {item.focus}
                                </p>
                              </div>
                            </div>
                            {isExpanded ? (
                              <ChevronDown size={20} className="opacity-60" />
                            ) : (
                              <ChevronRight size={20} className="opacity-60" />
                            )}
                          </div>

                          {isExpanded && (
                            <div className="mt-4 space-y-2 border-t border-current/10 pt-4">
                              {item.activities.map((activity, actIdx) => (
                                <div key={actIdx} className="flex items-start gap-2 text-sm">
                                  <span className="mt-1 text-current/60">•</span>
                                  <span className="text-slate-700">{activity}</span>
                                </div>
                              ))}
                              <div className="mt-3 flex items-center gap-2 text-xs font-medium text-current/70">
                                <Clock size={14} />
                                <span>Focus: {item.focus}</span>
                              </div>
                            </div>
                          )}

                          {!isExpanded && (
                            <div className="mt-2 flex flex-wrap gap-1">
                              {item.activities.slice(0, 2).map((activity, actIdx) => (
                                <span key={actIdx} className="text-xs text-current/60 truncate max-w-full">
                                  • {activity.substring(0, 30)}{activity.length > 30 ? "..." : ""}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Tips */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4 text-center">
                <div className="text-2xl mb-2">🧒</div>
                <p className="font-semibold text-sm">Classes 1-5</p>
                <p className="text-xs text-gray-600">Curiosity, creativity, reading, communication, sports, values</p>
              </div>
              <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 text-center">
                <div className="text-2xl mb-2">🚀</div>
                <p className="font-semibold text-sm">Classes 6-8</p>
                <p className="text-xs text-gray-600">Skill development, coding, STEM, leadership, career awareness</p>
              </div>
              <div className="rounded-xl border border-purple-100 bg-purple-50/50 p-4 text-center">
                <div className="text-2xl mb-2">🎯</div>
                <p className="font-semibold text-sm">Classes 9-10</p>
                <p className="text-xs text-gray-600">Aptitude assessment, stream selection, goal setting</p>
              </div>
              <div className="rounded-xl border border-rose-100 bg-rose-50/50 p-4 text-center">
                <div className="text-2xl mb-2">📚</div>
                <p className="font-semibold text-sm">Classes 11-12</p>
                <p className="text-xs text-gray-600">Career specialization, exam prep, internships, college planning</p>
              </div>
            </div>
          </div>
        </section>

        {/* Career Options After Class 12 */}
        <section className="py-16 bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                <BriefcaseBusiness size={16} />
                Career Pathways
              </div>
              <h2 className="mt-4 text-3xl font-bold text-slate-950 sm:text-4xl">
                Major Career Options After Class 12
              </h2>
              <p className="mt-4 text-gray-600">
                Explore diverse career paths across different streams
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {Object.entries(careerOptionsAfter12).map(([stream, careers]) => (
                <div key={stream} className="rounded-2xl border border-slate-200 bg-white p-6 hover:shadow-lg transition-shadow">
                  <h3 className="text-lg font-bold text-blue-700 mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-blue-600 rounded-full"></span>
                    {stream}
                  </h3>
                  <div className="space-y-1.5">
                    {careers.map((career, idx) => (
                      <p key={idx} className="text-sm text-gray-700 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                        {career}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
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
      <Footer />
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