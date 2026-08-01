"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BrainCircuit,
  Check,
  Crown,
  Sparkles,
  Users,
  X,
  Upload,
  Loader2,
  Calendar,
  Users as UsersIcon,
  Star,
  Award,
  BookOpen,
  MessageCircle,
} from "lucide-react";
import Image from "next/image";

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
    subtitle: "Weekly Live Career Mentorship",
    description:
      "Join live Google Meet sessions every weekend with personalised career guidance and expert mentorship.",
    price: "₹299",
    period: "/ month",
    icon: Crown,
    popular: true,
    discount: "Launch Offer - ₹199/month",
    discountP: "₹199",
    badge: {
      text: "📅 Every Saturday/Sunday • Live Google Meet",
      color: "blue",
    },
    features: [
      "Everything in Free",
      "Weekly LIVE Google Meet Class (Every Saturday or Sunday)",
      "Career assessment",
      "Personalised career recommendations",
      "Detailed career roadmap",
      "Course & college guidance",
      "Skill recommendations",
      "Career planning resources",
      "Priority support",
      "Class recording (if available)",
    ],
    buttonText: "Join Premium",
    href: "/register?plan=premium",
  },
  {
    name: "Career Assessment",
    subtitle: "Know Your Best Career",
    description:
      "A detailed career assessment with an in-depth report to discover your strengths and ideal career path.",
    price: "₹399",
    period: " / month",
    icon: BrainCircuit,
    popular: false,
    discount: "Special Price - ₹299",
    discountP: "₹299",
    features: [
      "Comprehensive career assessment",
      "Interest & aptitude analysis",
      "Strength & personality report",
      "Career compatibility score",
      "Top career recommendations",
      "Personalised career roadmap",
      "Downloadable PDF report",
    ],
    buttonText: "Take Assessment",
    href: "/career-assessment",
  },
  {
    name: "Career Counselling",
    subtitle: "2-Hour Personal Mentorship",
    description:
      "Get an exclusive one-to-one career counselling session with an expert on Google Meet.",
    price: "₹499",
    period: " / session",
    icon: Users,
    popular: false,
    discount: "Intro Price - ₹399/session",
    discountP: "₹399",
    badge: {
      text: "🎯 2-Hour 1-to-1 Session • Every Sunday",
      color: "emerald",
    },
    features: [
      "2-Hour 1-to-1 Google Meet Session",
      "Available Every Sunday",
      "Dedicated Career Expert",
      "Career assessment review",
      "Career & college planning",
      "Course selection guidance",
      "Personalised career roadmap",
      "Goal-setting & action plan",
      "Parents can also join the session",
      "Session summary & next steps",
    ],
    buttonText: "Book 1-to-1 Session",
    href: "/career-counselling",
  },
];

// Trust badges data
const trustBadges = [
  { icon: Award, label: "500+ Students Guided" },
  { icon: Star, label: "Expert Career Mentors" },
  { icon: Calendar, label: "Weekly LIVE Google Meet Classes" },
  { icon: UsersIcon, label: "Parents Welcome in Counselling Session" },
  { icon: BookOpen, label: "Personal Career Roadmap" },
  { icon: MessageCircle, label: "1-to-1 Expert Guidance" },
];

export default function PricingSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<typeof plans[0] | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    plan: "",
    amount: "",
    transactionId: "",
    remarks: "",
  });
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });
  const [imageError, setImageError] = useState(false);

  const handlePlanClick = (plan: typeof plans[0]) => {
    if (plan.name === "Free") {
      window.location.href = plan.href;
      return;
    }

    setSelectedPlan(plan);
    setFormData({
      ...formData,
      plan: plan.name,
      amount: plan.discountP?.replace("₹", "").trim() ?? "299",
    });
    setIsModalOpen(true);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setScreenshot(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshotPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const formDataObj = new FormData();
      formDataObj.append("name", formData.name);
      formDataObj.append("email", formData.email);
      formDataObj.append("phone", formData.phone);
      formDataObj.append("plan", formData.plan);
      formDataObj.append("amount", formData.amount);
      formDataObj.append("transactionId", formData.transactionId);
      formDataObj.append("remarks", formData.remarks);
      if (screenshot) {
        formDataObj.append("screenshot", screenshot);
      }

      const response = await fetch("/api/payment-request", {
        method: "POST",
        body: formDataObj,
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({
          type: "success",
          message: "Payment request submitted successfully! We'll verify it shortly.",
        });
        setTimeout(() => {
          setIsModalOpen(false);
          resetForm();
        }, 2000);
      } else {
        setSubmitStatus({
          type: "error",
          message: data.error || "Failed to submit payment request.",
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: "An error occurred. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      plan: "",
      amount: "",
      transactionId: "",
      remarks: "",
    });
    setScreenshot(null);
    setScreenshotPreview(null);
    setSubmitStatus({ type: null, message: "" });
  };

  const closeModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // You can add toast notification here
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white py-20 sm:py-24">
      {/* Background Decoration */}
      <div className="absolute left-0 top-0 -z-10 h-96 w-96 rounded-full bg-blue-100/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-indigo-100/30 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
            <Crown size={16} />
            Plans & Pricing
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Choose the Right Plan for Your{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Career Journey
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            From career exploration to personalised counselling, choose the
            guidance that fits your goals and take your next step with
            confidence.
          </p>
        </div>

        {/* Highlight Banner - New */}
        <div className="mt-8 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-1 shadow-lg">
          <div className="rounded-2xl bg-white/95 backdrop-blur-sm px-6 py-5 sm:px-8 sm:py-6">
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-blue-700">
                <span className="text-xl">🎓</span>
                Learn Directly from Career Experts
              </div>
              <div className="hidden h-6 w-px bg-gray-300 md:block" />
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-gray-700">
                <span className="flex items-center gap-1.5">
                  <span className="text-green-500">✅</span>
                  Weekly LIVE Google Meet Classes
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-green-500">✅</span>
                  Personal Career Roadmap
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-green-500">✅</span>
                  Expert Career Guidance
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-green-500">✅</span>
                  2-Hour 1-to-1 Counselling
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {trustBadges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-xs font-medium text-gray-700 shadow-sm ring-1 ring-gray-200/50 backdrop-blur-sm transition hover:shadow-md sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
              >
                <Icon className="h-3.5 w-3.5 text-blue-600 sm:h-4 sm:w-4" />
                <span>{badge.label}</span>
              </div>
            );
          })}
        </div>

        {/* Pricing Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => {
            const Icon = plan.icon;

            return (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-3xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  plan.popular
                    ? "border-blue-500 shadow-xl shadow-blue-100/50 ring-2 ring-blue-500/20"
                    : "border-slate-200 shadow-sm hover:border-blue-200"
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="whitespace-nowrap rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/30">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Extra Badge for Premium */}
                {plan.badge && (
                  <div className="absolute -right-2 top-4">
                    <div
                      className={`inline-flex items-center rounded-full ${
                        plan.badge.color === "blue"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-emerald-100 text-emerald-700"
                      } px-3 py-1 text-xs font-semibold shadow-md`}
                    >
                      {plan.badge.text}
                    </div>
                  </div>
                )}

                {/* Icon */}
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${
                    plan.popular
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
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

                {/* Price with Discount */}
                <div className="mt-6 border-b border-slate-100 pb-6">
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-bold tracking-tight text-slate-950">
                      {plan.price}
                    </span>

                    <span className="mb-1 text-sm text-gray-500">
                      {plan.period}
                    </span>
                  </div>

                  {plan.discount && (
                    <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green-50 to-emerald-50 px-3 py-1">
                      <span className="text-xs font-semibold text-green-700">
                        🎉 {plan.discount}
                      </span>
                    </div>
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
                <button
                  onClick={() => handlePlanClick(plan)}
                  className={`mt-7 cursor-pointer inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    plan.popular
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/20 hover:from-blue-700 hover:to-indigo-700"
                      : plan.name === "Free"
                      ? "border border-slate-200 bg-white text-slate-900 hover:border-blue-600 hover:bg-blue-50 hover:text-blue-600"
                      : "border border-slate-200 bg-white text-slate-900 hover:border-blue-600 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  {plan.buttonText}
                  <ArrowRight size={16} />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 to-slate-800 px-6 py-8 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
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
            className="mt-6 inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:from-blue-700 hover:to-indigo-700 lg:mt-0"
          >
            Talk to a Career Advisor
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>

      {/* Payment Modal - Fully Responsive */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 backdrop-blur-sm sm:items-center p-3 sm:p-4"
          onClick={closeModal}
        >
          <div
            className="relative my-4 w-full max-w-2xl mx-auto max-h-[98vh] sm:max-h-[95vh] overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button - Always visible */}
            <button
              onClick={closeModal}
              className="sticky right-3 top-3 z-10 ml-auto flex rounded-full p-2 text-red-400 transition-colors hover:bg-white hover:text-red-600 bg-white/80 backdrop-blur-sm"
              aria-label="Close modal"
            >
              <X size={20} className="text-red-700 sm:size-[22px] cursor-pointer" />
            </button>

            {/* Header */}
            <div className="mb-4 pr-10 sm:mb-6">
              <h3 className="text-xl font-bold text-slate-950 sm:text-2xl md:text-3xl">
                Submit Payment Request
              </h3>
              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                Complete your <strong>{formData.plan}</strong> plan payment and upload the
                screenshot for verification.
              </p>
            </div>

            {/* QR Code Section */}
            <div className="mb-6 rounded-xl border border-gray-200 bg-gray-50 p-4">
              <div className="flex flex-col items-center gap-4">
                <div className="text-center">
                  <h4 className="mb-1 text-sm font-semibold text-gray-700">
                    Scan to Pay
                  </h4>
                  <p className="text-xs text-gray-500">
                    Scan this QR code with your UPI app
                  </p>
                </div>

                <div className="relative">
                  <div className="flex items-center justify-center rounded-xl border-2 border-gray-200 bg-white p-3 shadow-md">
                    {!imageError ? (
                      <div className="relative flex w-full justify-center">
                        <div className="flex aspect-square w-full max-w-md items-center justify-center rounded-xl border-2 border-gray-200 bg-white p-4 shadow-md">
                          <Image
                            src="/images/qrig.jpg"
                            alt="Payment QR Code"
                            width={500}
                            height={500}
                            className="h-full w-full object-contain"
                            onError={() => setImageError(true)}
                            priority
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center text-gray-400">
                        <svg
                          className="mb-2 h-12 w-12"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 5h4v4H5V5zm10 0h4v4h-4V5zM5 15h4v4H5v-4zm5-10h4v4h-4V5zm0 5h4v4h-4v-4zm5 5h4v4h-4v-4z"
                          />
                        </svg>
                        <span className="text-center text-xs">
                          QR Code not available
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* UPI Details */}
                <div className="w-full max-w-xs rounded-lg border border-gray-200 bg-white p-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">UPI ID:</span>
                    <span className="font-medium text-gray-800">
                      7318079820-2@ybl
                    </span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard("7318079820-2@ybl")}
                      className="text-xs font-medium text-blue-600 hover:text-blue-800"
                    >
                      Copy
                    </button>
                  </div>
                </div>

                {/* Payment Instructions */}
                <div className="w-full max-w-xs rounded-lg border border-yellow-200 bg-yellow-50 p-3 text-xs text-gray-600">
                  <div className="flex items-start gap-2">
                    <span className="font-bold text-yellow-600">⚠️</span>
                    <span>
                      After scanning QR, enter amount{" "}
                      <strong>₹{formData.amount}</strong> and use{" "}
                      <strong>Transaction ID</strong> from your payment app
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* Personal Information */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700 sm:text-sm">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4 sm:py-2.5"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700 sm:text-sm">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4 sm:py-2.5"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 sm:text-sm">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4 sm:py-2.5"
                  placeholder="+91 98765 43210"
                />
              </div>

              {/* Plan Details */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700 sm:text-sm">
                    Plan
                  </label>
                  <input
                    type="text"
                    name="plan"
                    value={formData.plan}
                    readOnly
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 sm:px-4 sm:py-2.5"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700 sm:text-sm">
                    Amount (₹)
                  </label>
                  <input
                    type="text"
                    name="amount"
                    value={formData.amount}
                    readOnly
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 sm:px-4 sm:py-2.5"
                  />
                </div>
              </div>

              {/* Transaction ID */}
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 sm:text-sm">
                  Transaction ID *
                </label>
                <input
                  type="text"
                  name="transactionId"
                  required
                  value={formData.transactionId}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4 sm:py-2.5"
                  placeholder="Enter transaction ID from your payment"
                />
              </div>

              {/* Screenshot Upload */}
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 sm:text-sm">
                  Payment Screenshot *
                </label>
                <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-300 px-4 py-3 transition hover:border-blue-500 hover:bg-blue-50 sm:w-auto sm:px-6">
                    <Upload size={16} className="text-gray-500 sm:size-[18px]" />
                    <span className="max-w-[150px] truncate text-xs text-gray-600 sm:max-w-[200px] sm:text-sm">
                      {screenshot ? screenshot.name : "Upload Screenshot"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      required={!screenshot}
                    />
                  </label>

                  {screenshotPreview && (
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-200 sm:h-16 sm:w-16">
                      <img
                        src={screenshotPreview}
                        alt="Payment screenshot preview"
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setScreenshot(null);
                          setScreenshotPreview(null);
                        }}
                        className="absolute -right-1 -top-1 rounded-full bg-red-500 p-0.5 text-white hover:bg-red-600"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  )}
                </div>
                <p className="mt-1.5 text-[10px] text-gray-500 sm:text-xs">
                  Upload a clear screenshot of your payment confirmation
                </p>
              </div>

              {/* Remarks */}
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 sm:text-sm">
                  Remarks (Optional)
                </label>
                <textarea
                  name="remarks"
                  rows={3}
                  value={formData.remarks}
                  onChange={handleInputChange}
                  className="min-h-[60px] w-full resize-y rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4 sm:py-2.5"
                  placeholder="Any additional information..."
                />
              </div>

              {/* Status Messages */}
              {submitStatus.message && (
                <div
                  className={`rounded-lg border p-2.5 text-xs sm:p-3 sm:text-sm ${
                    submitStatus.type === "success"
                      ? "border-green-200 bg-green-50 text-green-700"
                      : submitStatus.type === "error"
                      ? "border-red-200 bg-red-50 text-red-700"
                      : ""
                  }`}
                >
                  {submitStatus.message}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:from-blue-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-70 sm:px-6 sm:py-3.5"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Payment Request"
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}