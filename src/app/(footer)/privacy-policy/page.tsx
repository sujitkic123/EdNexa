import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Cookie,
  Database,
  FileText,
  Lock,
  Mail,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the EdNexa Privacy Policy to understand how we collect, use, store, and protect your personal information when you use our career guidance services.",
};

const sections = [
  {
    id: "information",
    title: "1. Information We Collect",
    icon: Database,
  },
  {
    id: "usage",
    title: "2. How We Use Your Information",
    icon: UserCheck,
  },
  {
    id: "assessment",
    title: "3. Career Assessment Information",
    icon: FileText,
  },
  {
    id: "sharing",
    title: "4. Information Sharing",
    icon: ShieldCheck,
  },
  {
    id: "security",
    title: "5. Data Security",
    icon: Lock,
  },
  {
    id: "cookies",
    title: "6. Cookies",
    icon: Cookie,
  },
];

export default function PrivacyPolicyPage() {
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
              <ShieldCheck size={16} />
              Your Privacy Matters
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Privacy Policy
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
              This Privacy Policy explains how EdNexa collects, uses, stores,
              and protects information when you access our website and career
              guidance services.
            </p>

            <p className="mt-5 text-sm text-slate-500">
              Last Updated: 26 July 2026
            </p>
          </div>
        </div>
      </section>

      {/* Policy */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="mb-4 text-sm font-bold text-slate-900">
                On this page
              </p>

              <nav className="space-y-1">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-white hover:text-blue-600"
                  >
                    {section.title}
                  </a>
                ))}

                <a
                  href="#rights"
                  className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-white hover:text-blue-600"
                >
                  7. Your Rights
                </a>

                <a
                  href="#children"
                  className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-white hover:text-blue-600"
                >
                  8. Children&apos;s Privacy
                </a>

                <a
                  href="#contact"
                  className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-white hover:text-blue-600"
                >
                  9. Contact Us
                </a>
              </nav>
            </div>
          </aside>

          {/* Content */}
          <article className="min-w-0 max-w-4xl">
            <PolicyIntro />

            <PolicySection
              id="information"
              icon={<Database size={22} />}
              title="1. Information We Collect"
            >
              <p>
                We may collect information that you provide directly to EdNexa
                when you create an account, contact us, complete a career
                assessment, book counselling, purchase a service, or otherwise
                interact with our platform.
              </p>

              <p>This information may include:</p>

              <PolicyList
                items={[
                  "Name and contact information such as email address and phone number.",
                  "Age, class, education level, academic information, and career interests.",
                  "Account and profile information.",
                  "Career assessment responses and preferences.",
                  "Information you provide during career counselling or support enquiries.",
                  "Transaction and payment-related information where applicable.",
                  "Technical information such as browser type, device information, IP address, and website usage data.",
                ]}
              />
            </PolicySection>

            <PolicySection
              id="usage"
              icon={<UserCheck size={22} />}
              title="2. How We Use Your Information"
            >
              <p>
                We use information collected through EdNexa to operate,
                maintain, improve, and personalise our services.
              </p>

              <PolicyList
                items={[
                  "Create and manage your EdNexa account.",
                  "Provide career assessments and career recommendations.",
                  "Generate personalised career roadmaps.",
                  "Provide course, education, and skill guidance.",
                  "Deliver career counselling and related services.",
                  "Respond to enquiries and provide customer support.",
                  "Process payments and maintain transaction records.",
                  "Improve the functionality and user experience of our platform.",
                  "Send important service, account, and administrative communications.",
                  "Protect our platform against fraud, misuse, and security threats.",
                  "Comply with applicable legal and regulatory requirements.",
                ]}
              />
            </PolicySection>

            <PolicySection
              id="assessment"
              icon={<FileText size={22} />}
              title="3. Career Assessment Information"
            >
              <p>
                EdNexa may collect responses relating to your interests,
                preferences, education, strengths, goals, and other information
                when you complete a career assessment.
              </p>

              <p>
                This information may be used to generate career insights,
                recommendations, reports, and roadmaps intended to support your
                career exploration and decision-making.
              </p>

              <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
                <p className="font-semibold text-slate-900">
                  Important Information
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Career assessments and recommendations are guidance tools.
                  They should not be considered guarantees of admission,
                  employment, income, academic performance, or career success.
                </p>
              </div>
            </PolicySection>

            <PolicySection
              id="sharing"
              icon={<ShieldCheck size={22} />}
              title="4. How We Share Information"
            >
              <p>
                We do not sell your personal information. We may share
                information where reasonably necessary to provide and operate
                our services.
              </p>

              <p>Information may be shared with:</p>

              <PolicyList
                items={[
                  "Service providers that support hosting, communications, analytics, payments, or other platform operations.",
                  "Career counsellors or authorised professionals where required to provide a service you requested.",
                  "Government authorities or other parties when disclosure is required by applicable law or a valid legal process.",
                  "Relevant parties where necessary to protect the rights, safety, security, or property of EdNexa, our users, or others.",
                ]}
              />
            </PolicySection>

            <PolicySection
              id="security"
              icon={<Lock size={22} />}
              title="5. Data Security"
            >
              <p>
                We take reasonable administrative, technical, and organisational
                measures designed to protect personal information against
                unauthorised access, alteration, disclosure, loss, or misuse.
              </p>

              <p>
                However, no internet transmission or electronic storage system
                can be guaranteed to be completely secure. Users should also
                take appropriate steps to protect their account credentials.
              </p>
            </PolicySection>

            <PolicySection
              id="cookies"
              icon={<Cookie size={22} />}
              title="6. Cookies and Similar Technologies"
            >
              <p>
                EdNexa may use cookies and similar technologies to maintain
                sessions, remember preferences, understand how our website is
                used, improve performance, and provide relevant functionality.
              </p>

              <p>
                You may be able to manage cookies through your browser settings.
                Disabling certain cookies may affect some platform features.
              </p>
            </PolicySection>

            <PolicySection
              id="rights"
              icon={<UserCheck size={22} />}
              title="7. Your Rights and Choices"
            >
              <p>
                Subject to applicable law, you may have rights regarding the
                personal information we hold about you.
              </p>

              <PolicyList
                items={[
                  "Request access to your personal information.",
                  "Request correction of inaccurate or incomplete information.",
                  "Request deletion of certain personal information where applicable.",
                  "Withdraw consent where processing is based on your consent.",
                  "Manage certain communication preferences.",
                  "Raise questions or concerns regarding the handling of your information.",
                ]}
              />

              <p>
                Some information may need to be retained where required for
                legal, security, fraud prevention, accounting, or legitimate
                business purposes.
              </p>
            </PolicySection>

            <PolicySection
              id="children"
              icon={<ShieldCheck size={22} />}
              title="8. Children's Privacy"
            >
              <p>
                EdNexa provides career guidance services that may be relevant to
                school students, including individuals under the age of 18.
                Where required by applicable law, appropriate consent from a
                parent or legal guardian should be obtained before a minor
                provides personal information or uses services requiring such
                consent.
              </p>

              <p>
                Parents or guardians who believe a child has provided personal
                information inappropriately may contact us to request review or
                appropriate action.
              </p>
            </PolicySection>

            <PolicySection
              id="retention"
              icon={<Database size={22} />}
              title="9. Data Retention"
            >
              <p>
                We may retain personal information for as long as reasonably
                necessary to provide our services, maintain required records,
                resolve disputes, enforce agreements, protect our platform, and
                comply with applicable legal obligations.
              </p>
            </PolicySection>

            <PolicySection
              id="third-party"
              icon={<FileText size={22} />}
              title="10. Third-Party Services"
            >
              <p>
                Our platform may contain links to third-party websites or use
                third-party services. Their privacy practices are governed by
                their own policies, and EdNexa is not responsible for the
                privacy practices of independent third parties.
              </p>
            </PolicySection>

            <PolicySection
              id="changes"
              icon={<FileText size={22} />}
              title="11. Changes to This Privacy Policy"
            >
              <p>
                We may update this Privacy Policy periodically to reflect
                changes to our services, technology, business practices, or
                legal requirements.
              </p>

              <p>
                When the policy is updated, the revised version will be
                published on this page with an updated effective or revision
                date.
              </p>
            </PolicySection>

            <PolicySection
              id="contact"
              icon={<Mail size={22} />}
              title="12. Contact Us"
            >
              <p>
                If you have questions, concerns, or requests regarding this
                Privacy Policy or your personal information, please contact
                EdNexa.
              </p>

              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-lg font-bold text-slate-950">EdNexa</p>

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
            </PolicySection>

            {/* Bottom */}
            <div className="mt-12 border-t border-slate-200 pt-8">
              <p className="text-sm leading-6 text-slate-500">
                By accessing or using EdNexa, you acknowledge that you have read
                this Privacy Policy and understand how information may be
                handled as described above.
              </p>

              <Link
                href="/"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                <ArrowLeft size={16} />
                Return to EdNexa
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

function PolicyIntro() {
  return (
    <div className="mb-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
      <h2 className="text-xl font-bold text-slate-950">
        Introduction
      </h2>

      <p className="mt-3 text-sm leading-7 text-slate-600">
        EdNexa respects your privacy and is committed to handling personal
        information responsibly. This policy applies to information collected
        through our website, career assessments, counselling services, account
        features, and other EdNexa services.
      </p>
    </div>
  );
}

function PolicySection({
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

function PolicyList({ items }: { items: string[] }) {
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