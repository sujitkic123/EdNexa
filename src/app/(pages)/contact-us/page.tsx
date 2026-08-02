"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  XCircle,
} from "lucide-react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import { FaInstagram, FaFacebookF } from "react-icons/fa";


export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Remove old messages when user starts editing again
    if (error) {
      setError("");
    }

    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    setSubmitted(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          subject: formData.subject,
          message: formData.message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to send your message. Please try again."
        );
      }

      // Show success message
      setSubmitted(true);

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });

      // Hide success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (err) {
      console.error("Contact form error:", err);

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
     <>
       <Navbar/>
    <main className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-24">
        {/* Background effects */}
        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
            <MessageCircle size={16} />
            Contact Us
          </div>

          {/* Heading */}
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            We&apos;re Here to Help You Find Your{" "}
            <span className="text-blue-400">Career Direction</span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            Have questions about career assessment, counselling, courses, or
            your career roadmap? Send us a message and our team will help you
            find the right next step.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            {/* ========================================= */}
            {/* LEFT SIDE */}
            {/* ========================================= */}

            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Get in Touch
              </span>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Let&apos;s Talk About Your Future
              </h2>

              <p className="mt-4 max-w-lg text-base leading-7 text-gray-600">
                Whether you are a student, parent, or someone looking for career
                guidance, our team is ready to answer your questions and help
                you understand the available options.
              </p>

              {/* Contact Cards */}
              <div className="mt-8 space-y-4">
                <ContactInfo
                  icon={<Phone size={21} />}
                  title="Call Us"
                  value="+91 8303930618"
                  description="Speak directly with our team"
                  href="tel:+918303930618"
                />

                <ContactInfo
                  icon={<Mail size={21} />}
                  title="Email Us"
                  value="support@ednexa.online"
                  description="Send us your questions anytime"
                  href="mailto:support@ednexa.online"
                />

                <ContactInfo
                  icon={<MapPin size={21} />}
                  title="Our Location"
                  value="Uttar Pradesh, India"
                  description="Career guidance & student support"
                />

                <ContactInfo
                  icon={<Clock size={21} />}
                  title="Working Hours"
                  value="Saturday-Sunday"
                  description="10:00 AM - 10:00 PM"
                />
              </div>
                <div className=" flex items-center gap-4 mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
  <a
   href="https://www.facebook.com/share/1BJVKK9rsY"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
    className="flex h-10 w-10 items-center justify-center rounded-full border border-pink-500 bg-pink-500 text-white transition-all duration-300 hover:border-pink-500 hover:bg-pink-500 hover:text-white"
  >
    <FaFacebookF size={20} />
  </a>

  <a
    
    href="https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=ioe9b0d"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Facebook"
    className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-600 bg-blue-600 text-white transition-all duration-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
  >
    <FaInstagram size={20} />
  </a>
                  </div>

              {/* Help Box */}
              <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <p className="font-semibold text-slate-900">
                  Looking for career counselling?
                </p>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Tell us your current class, education level, or career
                  question in the message. This will help our team understand
                  your requirements better.
                </p>
              </div>
            </div>

            {/* ========================================= */}
            {/* RIGHT SIDE - FORM */}
            {/* ========================================= */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8 lg:p-10">
              {/* Form Header */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-950">
                  Send Us a Message
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Fill out the form below and our team will get back to you as
                  soon as possible.
                </p>
              </div>

              {/* ========================================= */}
              {/* SUCCESS MESSAGE */}
              {/* ========================================= */}

              {submitted && (
                <div className="mb-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-green-600"
                  />

                  <div>
                    <p className="text-sm font-semibold text-green-800">
                      Message sent successfully!
                    </p>

                    <p className="mt-1 text-sm text-green-700">
                      Thank you for contacting EdNexa. We&apos;ll get back to
                      you soon.
                    </p>
                  </div>
                </div>
              )}

              {/* ========================================= */}
              {/* ERROR MESSAGE */}
              {/* ========================================= */}

              {error && (
                <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
                  <XCircle
                    size={20}
                    className="mt-0.5 shrink-0 text-red-600"
                  />

                  <div>
                    <p className="text-sm font-semibold text-red-800">
                      Failed to send message
                    </p>

                    <p className="mt-1 text-sm text-red-700">{error}</p>
                  </div>
                </div>
              )}

              {/* ========================================= */}
              {/* CONTACT FORM */}
              {/* ========================================= */}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name + Email */}
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <FormField label="Full Name" required>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={loading}
                      required
                      autoComplete="name"
                      placeholder="Enter your full name"
                      className="form-input"
                    />
                  </FormField>

                  {/* Email */}
                  <FormField label="Email Address" required>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={loading}
                      required
                      autoComplete="email"
                      placeholder="Enter your email"
                      className="form-input"
                    />
                  </FormField>
                </div>

                {/* Phone + Subject */}
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Phone */}
                  <FormField label="Phone Number">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={loading}
                      autoComplete="tel"
                      placeholder="+91 XXXXX XXXXX"
                      className="form-input"
                    />
                  </FormField>

                  {/* Subject */}
                  <FormField label="How can we help?" required>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      disabled={loading}
                      required
                      className="form-input"
                    >
                      <option value="">Select an option</option>

                      <option value="career-assessment">
                        Career Assessment
                      </option>

                      <option value="career-counselling">
                        Career Counselling
                      </option>

                      <option value="career-roadmap">Career Roadmap</option>

                      <option value="course-guidance">Course Guidance</option>

                      <option value="plans">Plans & Pricing</option>

                      <option value="other">Other</option>
                    </select>
                  </FormField>
                </div>

                {/* Message */}
                <FormField label="Message" required>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    disabled={loading}
                    required
                    rows={6}
                    maxLength={2000}
                    placeholder="Tell us about your career question or how we can help..."
                    className="form-input resize-none"
                  />

                  <div className="mt-1 text-right text-xs text-gray-400">
                    {formData.message.length}/2000
                  </div>
                </FormField>

                {/* ========================================= */}
                {/* SUBMIT BUTTON */}
                {/* ========================================= */}

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      Send Message
                      <ArrowRight size={17} />
                    </>
                  )}
                </button>

                {/* Privacy Text */}
                <p className="text-center text-xs leading-5 text-gray-400">
                  By submitting this form, you agree that EdNexa may contact
                  you regarding your enquiry.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* CTA */}
      {/* ========================================= */}

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-blue-600 px-6 py-10 text-center sm:px-10 sm:py-12">
            <h2 className="text-3xl font-bold text-white">
              Ready to Start Your Career Journey?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
              Discover your strengths, explore suitable careers, and build a
              clear roadmap for your future with EdNexa.
            </p>

            <a
              href="/contact-us"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
            >
              Start Career Assessment
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </main>
    <Footer/>
    </>
  );
}

/* ======================================================
   CONTACT INFO COMPONENT
====================================================== */

interface ContactInfoProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
  href?: string;
}

function ContactInfo({
  icon,
  title,
  value,
  description,
  href,
}: ContactInfoProps) {
  const content = (
    <div className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-md">
      {/* Icon */}
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
        {icon}
      </div>

      {/* Content */}
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
          {title}
        </p>

        <p className="mt-1 font-semibold text-slate-900">{value}</p>

        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>
    </div>
  );

  if (href) {
    return <a href={href}>{content}</a>;
  }

  return content;
}

/* ======================================================
   FORM FIELD COMPONENT
====================================================== */

function FormField({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}

        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {children}
    </div>
  );
}