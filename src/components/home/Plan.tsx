import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Check,
  Crown,
  Sparkles,
  Users,
} from "lucide-react";

const plans = [
  {
    name: "Free",
    subtitle: "Start Exploring Your Career",
    description:
      "A simple way to explore career opportunities and begin planning your future.",
    price: "₹0",
    period: "forever",
    icon: Sparkles,
    popular: false,
    features: [
      "Explore career options",
      "Basic career guidance",
      "Career information",
      "Explore courses & career paths",
      "Basic career roadmap",
      "Career resources",
    ],
    buttonText: "Get Started Free",
    href: "/career-paths",
  },
  {
    name: "Premium",
    subtitle: "Complete Career Guidance",
    description:
      "Personalised guidance and deeper insights to help you make confident career decisions.",
    price: "₹499",
    period: "/ month",
    yearlyPrice: "₹4,999/year",
    icon: Crown,
    popular: true,
    features: [
      "Career assessment",
      "Personalised career recommendations",
      "Detailed career roadmap",
      "Course guidance",
      "Skill recommendations",
      "Career planning resources",
      "Priority guidance support",
    ],
    buttonText: "Choose Premium",
    href: "/register?plan=premium",
  },
  {
    name: "Career Assessment",
    subtitle: "Discover Your Right Direction",
    description:
      "Understand your interests and strengths to discover career options that may suit you.",
    price: "₹999",
    yearlyPrice: "₹9,999/year",
     period: "/ month",
    icon: BrainCircuit,
    popular: false,
    features: [
      "Comprehensive career assessment",
      "Interest & strength analysis",
      "Career compatibility insights",
      "Recommended career options",
      "Personalised assessment report",
      "Career roadmap recommendations",
    ],
    buttonText: "Take Assessment",
    href: "/career-assessment",
  },
  {
    name: "Career Counselling",
    subtitle: "Speak With a Career Expert",
    description:
      "Get one-to-one professional guidance for your career, education and future plans.",
    price: "₹1,499",
    period: "/ session",
    icon: Users,
    popular: false,
    features: [
      "One-to-one career counselling",
      "Career assessment review",
      "Career options discussion",
      "Course & education guidance",
      "Personalised career roadmap",
      "Action plan & next steps",
    ],
    buttonText: "Book Counselling",
    href: "/career-counselling",
  },
];

export default function PricingSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24">
      {/* Background Decoration */}
      <div className="absolute left-0 top-0 -z-10 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-indigo-100/50 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
            <Crown size={16} />
            Plans & Pricing
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Choose the Right Plan for Your{" "}
            <span className="text-blue-600">Career Journey</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            From career exploration to personalised counselling, choose the
            guidance that fits your goals and take your next step with
            confidence.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => {
            const Icon = plan.icon;

            return (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-3xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  plan.popular
                    ? "border-blue-500 shadow-xl shadow-blue-100"
                    : "border-slate-200 shadow-sm hover:border-blue-200"
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="whitespace-nowrap rounded-full bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${
                    plan.popular
                      ? "bg-blue-600 text-white"
                      : "bg-blue-50 text-blue-600"
                  }`}
                >
                  <Icon size={23} />
                </div>

                {/* Plan Info */}
                <div>
                  <h3 className="text-xl font-bold text-slate-950">
                    {plan.name}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-blue-600">
                    {plan.subtitle}
                  </p>

                  <p className="mt-3 min-h-[60px] text-sm leading-6 text-gray-500">
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mt-6 border-b border-slate-100 pb-6">
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-bold tracking-tight text-slate-950">
                      {plan.price}
                    </span>

                    <span className="mb-1 text-sm text-gray-500">
                      {plan.period}
                    </span>
                  </div>

                  {plan.yearlyPrice && (
                    <p className="mt-2 text-sm font-medium text-green-600">
                      Or {plan.yearlyPrice}
                    </p>
                  )}
                </div>

                {/* Features */}
                <div className="mt-6 flex-1">
                  <p className="mb-4 text-sm font-semibold text-slate-900">
                    What&apos;s included:
                  </p>

                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-gray-600"
                      >
                        <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600">
                          <Check size={13} strokeWidth={3} />
                        </div>

                        <span className="leading-5">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Button */}
                <Link
                  href={plan.href}
                  className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    plan.popular
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"
                      : "border border-slate-200 bg-white text-slate-900 hover:border-blue-600 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  {plan.buttonText}
                  <ArrowRight size={16} />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 overflow-hidden rounded-3xl bg-slate-950 px-6 py-8 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div>
            <p className="text-sm font-semibold text-blue-400">
              Need help choosing?
            </p>

            <h3 className="mt-2 text-2xl font-bold text-white">
              Not sure which plan is right for you?
            </h3>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
              Talk to our team and understand which career guidance option
              best matches your current education, goals, and requirements.
            </p>
          </div>

          <Link
            href="/contact-us"
            className="mt-6 inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500 lg:mt-0"
          >
            Talk to a Career Advisor
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}