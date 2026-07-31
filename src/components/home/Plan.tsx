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
    discount: null,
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
    discount: "20% OFF - ₹399/month",
    discountP: "₹399",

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
    discount: "15% OFF - ₹849/month",
    discountP: "₹849",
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
    discount: "10% OFF - ₹1,349/session",
    discountP: "₹1,349",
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
      // Redirect for free plan
      window.location.href = plan.href;
      return;
    }

    setSelectedPlan(plan);
   setFormData({
  ...formData,
  plan: plan.name,
  amount: plan.discountP?.replace("₹", "").trim() ?? "399",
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
                    <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1">
                      <span className="text-xs font-semibold text-green-700">
                        🎉 {plan.discount}
                      </span>
                    </div>
                  )}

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
                <button
                  onClick={() => handlePlanClick(plan)}
                  className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    plan.popular
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"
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

      
      {/* Payment Modal - Fully Responsive */}
{isModalOpen && (
  <div 
    className="fixed inset-0 z-50 flex items-start sm:items-center justify-center overflow-y-auto bg-black/50 backdrop-blur-sm p-3 sm:p-4"
    onClick={closeModal}
  >
    <div 
      className="relative w-full max-w-2xl my-4 sm:my-8 mx-auto rounded-2xl bg-white p-4 sm:p-6 md:p-8 shadow-2xl max-h-[98vh] sm:max-h-[95vh] overflow-y-auto"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Close Button - Always visible */}
      <button
        onClick={closeModal}
        className="sticky right-3 top-3 sm:left-4 sm:top-4 z-10 rounded-full p-2 text-red-400 hover:bg-white hover:text-red-600 transition-colors bg-white/80 backdrop-blur-sm"
        aria-label="Close modal"
      >
        <X size={20} className="sm:size-[22px] text-red-700 cursor-pointer" />
      </button>

      {/* Header */}
      <div className="mb-4 sm:mb-6 pr-10">
        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-950">
          Submit Payment Request
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-gray-500">
          Complete your <strong>{formData.plan}</strong> plan payment and upload the
          screenshot for verification.
        </p>
      </div>

      {/* QR Code Section */}
      <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
        <div className="flex flex-col items-center gap-4">
          <div className="text-center">
            <h4 className="text-sm font-semibold text-gray-700 mb-1">Scan to Pay</h4>
            <p className="text-xs text-gray-500">Scan this QR code with your UPI app</p>
          </div>
          
         <div className="relative">
      <div className="flex  items-center justify-center rounded-xl border-2 border-gray-200 bg-white p-3 shadow-md ">
        {!imageError ? (
          <div className="relative flex justify-center w-full">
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
          <div className="w-full max-w-xs bg-white rounded-lg p-3 border border-gray-200">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">UPI ID:</span>
              <span className="font-medium text-gray-800">7318079820-2@ybl</span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText('your-upi@paytm');
                  // Add toast notification here
                }}
                className="text-blue-600 hover:text-blue-800 text-xs font-medium"
              >
                Copy
              </button>
            </div>
          </div>

          {/* Payment Instructions */}
          <div className="w-full max-w-xs text-xs text-gray-600 bg-yellow-50 p-3 rounded-lg border border-yellow-200">
            <div className="flex items-start gap-2">
              <span className="text-yellow-600 font-bold">⚠️</span>
              <span>
                After scanning QR, enter amount <strong>₹{formData.amount}</strong> and 
                use <strong>Transaction ID</strong> from your payment app
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
        {/* Personal Information */}
        <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs sm:text-sm font-medium text-slate-700">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleInputChange}
              className="w-full rounded-lg border border-slate-200 px-3 sm:px-4 py-2 sm:py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs sm:text-sm font-medium text-slate-700">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className="w-full rounded-lg border border-slate-200 px-3 sm:px-4 py-2 sm:py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              placeholder="john@example.com"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs sm:text-sm font-medium text-slate-700">
            Phone Number *
          </label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleInputChange}
            className="w-full rounded-lg border border-slate-200 px-3 sm:px-4 py-2 sm:py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="+91 98765 43210"
          />
        </div>

        {/* Plan Details */}
        <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs sm:text-sm font-medium text-slate-700">
              Plan
            </label>
            <input
              type="text"
              name="plan"
              value={formData.plan}
              readOnly
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 sm:px-4 py-2 sm:py-2.5 text-sm text-slate-700"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs sm:text-sm font-medium text-slate-700">
              Amount (₹)
            </label>
            <input
              type="text"
              name="amount"
              value={formData.amount}
              readOnly
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 sm:px-4 py-2 sm:py-2.5 text-sm text-slate-700"
            />
          </div>
        </div>

        {/* Transaction ID */}
        <div>
          <label className="mb-1 block text-xs sm:text-sm font-medium text-slate-700">
            Transaction ID *
          </label>
          <input
            type="text"
            name="transactionId"
            required
            value={formData.transactionId}
            onChange={handleInputChange}
            className="w-full rounded-lg border border-slate-200 px-3 sm:px-4 py-2 sm:py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="Enter transaction ID from your payment"
          />
        </div>

        {/* Screenshot Upload */}
        <div>
          <label className="mb-1 block text-xs sm:text-sm font-medium text-slate-700">
            Payment Screenshot *
          </label>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
            <label className="flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-300 px-4 sm:px-6 py-3 transition hover:border-blue-500 hover:bg-blue-50">
              <Upload size={16} className="text-gray-500 sm:size-[18px]" />
              <span className="text-xs sm:text-sm text-gray-600 truncate max-w-[150px] sm:max-w-[200px]">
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
              <div className="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-lg border border-slate-200">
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
          <p className="mt-1.5 text-[10px] sm:text-xs text-gray-500">
            Upload a clear screenshot of your payment confirmation
          </p>
        </div>

        {/* Remarks */}
        <div>
          <label className="mb-1 block text-xs sm:text-sm font-medium text-slate-700">
            Remarks (Optional)
          </label>
          <textarea
            name="remarks"
            rows={3}
            value={formData.remarks}
            onChange={handleInputChange}
            className="w-full rounded-lg border border-slate-200 px-3 sm:px-4 py-2 sm:py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 resize-y min-h-[60px]"
            placeholder="Any additional information..."
          />
        </div>

        {/* Status Messages */}
        {submitStatus.message && (
          <div
            className={`rounded-lg p-2.5 sm:p-3 text-xs sm:text-sm ${
              submitStatus.type === "success"
                ? "bg-green-50 text-green-700 border border-green-200"
                : submitStatus.type === "error"
                ? "bg-red-50 text-red-700 border border-red-200"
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
          className="w-full cursor-pointer rounded-xl bg-blue-600 px-4 sm:px-6 py-3 sm:py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70 flex items-center justify-center gap-2"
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