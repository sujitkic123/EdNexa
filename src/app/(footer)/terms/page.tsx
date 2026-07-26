import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  FileText,
  GraduationCap,
  Mail,
  Scale,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the EdNexa Terms & Conditions governing the use of our career guidance, career assessment, counselling, roadmap, and educational services.",
};

export default function TermsPage() {
  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-16 sm:py-20">
        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
              <Scale size={16} />
              Legal Information
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Terms & Conditions
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
              These Terms & Conditions govern your access to and use of the
              EdNexa website, career assessments, counselling, career roadmaps,
              course guidance, and related services.
            </p>

            <p className="mt-5 text-sm text-slate-500">
              Last Updated: 26 July 2026
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="mb-4 text-sm font-bold text-slate-950">
                On this page
              </p>

              <nav className="space-y-1">
                {[
                  ["acceptance", "1. Acceptance of Terms"],
                  ["services", "2. Our Services"],
                  ["accounts", "3. User Accounts"],
                  ["assessment", "4. Career Guidance"],
                  ["payments", "5. Payments"],
                  ["conduct", "6. User Conduct"],
                  ["intellectual-property", "7. Intellectual Property"],
                  ["third-party", "8. Third-Party Services"],
                  ["liability", "9. Limitation of Liability"],
                  ["termination", "10. Termination"],
                  ["changes", "11. Changes to Terms"],
                  ["contact", "12. Contact Us"],
                ].map(([id, title]) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-white hover:text-blue-600"
                  >
                    {title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Terms */}
          <article className="min-w-0 max-w-4xl">
            {/* Introduction */}
            <div className="mb-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-xl font-bold text-slate-950">
                Introduction
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                Welcome to EdNexa. By accessing or using our website and
                services, you agree to these Terms & Conditions. Please read
                them carefully before using the platform.
              </p>
            </div>

            <TermsSection
              id="acceptance"
              icon={<CheckCircle2 size={21} />}
              title="1. Acceptance of Terms"
            >
              <p>
                By accessing, registering with, purchasing from, or otherwise
                using EdNexa, you acknowledge that you have read, understood,
                and agree to these Terms & Conditions and our Privacy Policy.
              </p>

              <p>
                If you do not agree with these terms, you should not use the
                EdNexa platform or services.
              </p>
            </TermsSection>

            <TermsSection
              id="services"
              icon={<GraduationCap size={21} />}
              title="2. Our Services"
            >
              <p>
                EdNexa provides educational and career guidance services
                designed to help users explore education and career
                opportunities.
              </p>

              <TermsList
                items={[
                  "Career assessments",
                  "Career recommendations",
                  "Personalised career roadmaps",
                  "Career counselling",
                  "Course and education guidance",
                  "Skill recommendations",
                  "Career information and resources",
                  "Other related educational and guidance services",
                ]}
              />

              <p>
                We may modify, add, suspend, or discontinue certain features or
                services where reasonably necessary.
              </p>
            </TermsSection>

            <TermsSection
              id="accounts"
              icon={<UserCheck size={21} />}
              title="3. User Accounts"
            >
              <p>
                Certain EdNexa services may require you to create an account.
                You agree to provide accurate and current information during
                registration.
              </p>

              <TermsList
                items={[
                  "You are responsible for maintaining the confidentiality of your account credentials.",
                  "You must not share your account with unauthorised persons.",
                  "You are responsible for activity conducted through your account.",
                  "You should notify EdNexa if you believe your account has been accessed without authorisation.",
                ]}
              />
            </TermsSection>

            <TermsSection
              id="assessment"
              icon={<FileText size={21} />}
              title="4. Career Assessments & Guidance"
            >
              <p>
                Career assessments, recommendations, counselling, roadmaps, and
                other guidance provided by EdNexa are intended to support
                education and career exploration.
              </p>

              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    size={21}
                    className="mt-0.5 shrink-0 text-amber-600"
                  />

                  <div>
                    <p className="font-semibold text-slate-900">
                      Important Disclaimer
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      EdNexa does not guarantee admission to any institution,
                      examination results, employment, salary, placement,
                      business success, or any particular career outcome.
                    </p>
                  </div>
                </div>
              </div>

              <p>
                Users should consider their personal circumstances, academic
                requirements, financial situation, and other relevant factors
                before making significant education or career decisions.
              </p>
            </TermsSection>

            <TermsSection
              id="payments"
              icon={<CreditCard size={21} />}
              title="5. Payments, Plans & Subscriptions"
            >
              <p>
                Some EdNexa services may be available through paid plans,
                subscriptions, assessments, or counselling packages.
              </p>

              <TermsList
                items={[
                  "Prices applicable to a service will be displayed before purchase.",
                  "Users are responsible for providing valid billing and payment information.",
                  "Monthly or yearly subscriptions may be subject to the billing terms displayed during purchase.",
                  "Features included in each plan may vary.",
                  "Taxes may be charged where applicable.",
                ]}
              />

              <p>
                Any cancellation or refund eligibility will be governed by the
                refund or cancellation policy applicable at the time of
                purchase.
              </p>
            </TermsSection>

            <TermsSection
              id="conduct"
              icon={<ShieldCheck size={21} />}
              title="6. Acceptable Use"
            >
              <p>When using EdNexa, you agree not to:</p>

              <TermsList
                items={[
                  "Use the platform for unlawful or fraudulent purposes.",
                  "Attempt to gain unauthorised access to accounts, systems, or data.",
                  "Interfere with the security or operation of the platform.",
                  "Upload malicious code, viruses, or harmful content.",
                  "Misrepresent your identity or impersonate another person.",
                  "Copy, scrape, reproduce, or commercially exploit platform content without permission.",
                  "Use the platform in a way that violates applicable laws or the rights of others.",
                ]}
              />
            </TermsSection>

            <TermsSection
              id="intellectual-property"
              icon={<FileText size={21} />}
              title="7. Intellectual Property"
            >
              <p>
                Unless otherwise stated, EdNexa owns or is authorised to use
                the content, branding, graphics, assessments, reports,
                software, design elements, text, and other materials available
                through the platform.
              </p>

              <p>
                You may use platform content for your personal and
                non-commercial purposes in accordance with these terms. You may
                not reproduce, distribute, modify, sell, or commercially
                exploit protected EdNexa materials without appropriate
                permission.
              </p>
            </TermsSection>

            <TermsSection
              id="third-party"
              icon={<ShieldCheck size={21} />}
              title="8. Third-Party Services & Links"
            >
              <p>
                EdNexa may provide information about or links to third-party
                websites, colleges, universities, courses, employers, payment
                providers, or other services.
              </p>

              <p>
                Third-party services operate under their own terms and
                policies. EdNexa is not responsible for independent
                third-party websites, services, availability, pricing,
                representations, or practices.
              </p>
            </TermsSection>

            <TermsSection
              id="liability"
              icon={<Scale size={21} />}
              title="9. Limitation of Liability"
            >
              <p>
                EdNexa aims to provide useful and reliable information, but
                educational requirements, course details, eligibility rules,
                examinations, fees, employment conditions, and career markets
                may change over time.
              </p>

              <p>
                Users should independently verify important information with
                the relevant educational institution, examination authority,
                employer, government body, or other official source before
                making decisions.
              </p>

              <p>
                To the extent permitted by applicable law, EdNexa will not be
                liable for indirect, incidental, consequential, or similar
                losses arising from reliance on platform information or the use
                or inability to use our services.
              </p>
            </TermsSection>

            <TermsSection
              id="minors"
              icon={<UserCheck size={21} />}
              title="10. Students & Minors"
            >
              <p>
                EdNexa may provide services intended for school students,
                including users under 18 years of age.
              </p>

              <p>
                Where required by applicable law, minors should use services
                requiring consent with the involvement and permission of a
                parent or legal guardian.
              </p>
            </TermsSection>

            <TermsSection
              id="termination"
              icon={<ShieldCheck size={21} />}
              title="11. Suspension & Termination"
            >
              <p>
                We may restrict, suspend, or terminate access to EdNexa where a
                user violates these terms, misuses the platform, creates
                security risks, engages in unlawful activity, or where action
                is reasonably necessary to protect users or the platform.
              </p>
            </TermsSection>

            <TermsSection
              id="changes"
              icon={<FileText size={21} />}
              title="12. Changes to These Terms"
            >
              <p>
                We may update these Terms & Conditions periodically to reflect
                changes to our services, business practices, technology, or
                legal requirements.
              </p>

              <p>
                Updated terms will be published on this page with a revised
                date. Continued use of the platform after applicable changes
                may constitute acceptance of the updated terms.
              </p>
            </TermsSection>

            <TermsSection
              id="contact"
              icon={<Mail size={21} />}
              title="13. Contact Us"
            >
              <p>
                If you have questions regarding these Terms & Conditions,
                please contact EdNexa.
              </p>

              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-lg font-bold text-slate-950">
                  EdNexa
                </p>

                <div className="mt-4 space-y-2 text-sm text-slate-600">
                  <p>
                    Email:{" "}
                    <a
                      href="mailto:support@ednexa.online"
                      className="font-medium text-blue-600 hover:underline"
                    >
                      support@ednexa.online
                    </a>
                  </p>

                  <p>Location: Uttar Pradesh, India</p>
                </div>
              </div>
            </TermsSection>

            {/* Agreement */}
            <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <h3 className="font-bold text-slate-950">
                Agreement to These Terms
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                By accessing or using EdNexa, you acknowledge that you have
                read and understood these Terms & Conditions and agree to be
                bound by them.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4 border-t border-slate-200 pt-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                <ArrowLeft size={16} />
                Return to EdNexa
              </Link>

              <Link
                href="/privacy-policy"
                className="text-sm font-semibold text-slate-600 hover:text-blue-600"
              >
                Privacy Policy
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

function TermsSection({
  id,
  icon,
  title,
  children,
}: {
  id: string;
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-b border-slate-100 py-9 first:pt-0"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          {icon}
        </div>

        <h2 className="text-xl font-bold text-slate-950 sm:text-2xl">
          {title}
        </h2>
      </div>

      <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
        {children}
      </div>
    </section>
  );
}

function TermsList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <CheckCircle2
            size={18}
            className="mt-1 shrink-0 text-blue-600"
          />

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}