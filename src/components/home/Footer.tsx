import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
  Map,
} from "lucide-react";

const careerLinks = [
  { name: "Career Map", href: "/career-map" },
  { name: "Career Paths", href: "/career-paths" },
  { name: "Courses", href: "/courses" },
  { name: "Career Guidance", href: "/career-guidance" },
];

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-gray-300">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          
          {/* Brand */}
          <div>
            <Link href="/" className="mb-5 inline-flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Map size={22} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-white">
                  EdNexa
                </h2>
                <p className="text-[10px] font-medium tracking-wider text-gray-400">
                  FIND YOUR RIGHT CAREER
                </p>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-6 text-gray-400">
              Helping students discover the right career path with expert
              guidance, career roadmaps, courses, and skill development.
            </p>

           
          </div>

          {/* Career Links */}
          <div>
            <h3 className="mb-5 text-base font-semibold text-white">
              Explore Careers
            </h3>

            <ul className="space-y-3">
              {careerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition hover:text-blue-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-base font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition hover:text-blue-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-base font-semibold text-white">
              Contact Us
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-blue-500"
                />
                <p className="text-sm leading-6 text-gray-400">
                  Uttar Pradesh, India
                </p>
              </div>

              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 text-sm text-gray-400 transition hover:text-blue-400"
              >
                <Phone size={18} className="shrink-0 text-blue-500" />
                +91 98765 43210
              </a>

              <a
                href="mailto:info@careermap.com"
                className="flex items-center gap-3 text-sm text-gray-400 transition hover:text-blue-400"
              >
                <Mail size={18} className="shrink-0 text-blue-500" />
                info@careermap.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} CareerMap. All rights reserved.
          </p>

          <p className="text-sm text-gray-500">
            Empowering students to build a better future.
          </p>
        </div>
      </div>
    </footer>
  );
}