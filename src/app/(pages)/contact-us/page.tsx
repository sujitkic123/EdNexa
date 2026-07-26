"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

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
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Connect your API/email service here
    console.log(formData);

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-24">
        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
            <MessageCircle size={16} />
            Contact Us
          </div>

          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            We&apos;re Here to Help You Find Your{" "}
            <span className="text-blue-400">Career Direction</span>
          </h1>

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
            {/* Left */}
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

              {/* Help box */}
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

            {/* Form */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8 lg:p-10">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-950">
                  Send Us a Message
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Fill out the form below and our team will get back to you as
                  soon as possible.
                </p>
              </div>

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

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name + Email */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="Full Name" required>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                      className="form-input"
                    />
                  </FormField>

                  <FormField label="Email Address" required>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email"
                      className="form-input"
                    />
                  </FormField>
                </div>

                {/* Phone + Subject */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="Phone Number">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className="form-input"
                    />
                  </FormField>

                  <FormField label="How can we help?" required>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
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
                    required
                    rows={6}
                    placeholder="Tell us about your career question or how we can help..."
                    className="form-input resize-none"
                  />
                </FormField>

                {/* Submit */}
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
                >
                  <Send size={17} />
                  Send Message
                  <ArrowRight size={17} />
                </button>

                <p className="text-center text-xs leading-5 text-gray-400">
                  By submitting this form, you agree that EdNexa may contact
                  you regarding your enquiry.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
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
              href="/career-assessment"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
            >
              Start Career Assessment
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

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
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
        {icon}
      </div>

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