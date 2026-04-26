import {
  Facebook,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { Link } from "react-router-dom";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

const serviceLinks = [
  "Wedding Films",
  "Corporate Films",
  "Event Coverage",
  "Documentaries",
  "Commercial Photography",
  "Music Video",
];

const socialLinks = [
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://instagram.com/rbproduction",
  },
  { icon: Youtube, label: "YouTube", href: "https://youtube.com/rbproduction" },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/company/rbproduction",
  },
  {
    icon: Facebook,
    label: "Facebook",
    href: "https://facebook.com/rbproduction",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? window.location.hostname
      : "rb-production.in";

  return (
    <footer style={{ backgroundColor: "#0A0A0A" }} data-ocid="footer.container">
      {/* Gold divider */}
      <div style={{ height: 1, backgroundColor: "#C9A84C", opacity: 0.5 }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Col 1 — Branding */}
          <div className="lg:col-span-1">
            <div className="flex items-baseline gap-2 mb-3">
              <span
                className="font-display text-4xl font-bold"
                style={{ color: "#C9A84C" }}
              >
                RB
              </span>
              <span
                className="font-mono-accent uppercase-spaced text-xs"
                style={{ color: "#F5F0E8", opacity: 0.6 }}
              >
                PRODUCTION
              </span>
            </div>
            <p
              className="font-body text-sm leading-relaxed mb-3 italic font-display"
              style={{ color: "#F5F0E8", opacity: 0.7 }}
            >
              "We Don't Just Capture Moments. We Craft Legacies."
            </p>
            <p
              className="font-mono-accent text-xs uppercase-spaced"
              style={{ color: "#8A8A8A" }}
            >
              Dehradun, Uttarakhand
            </p>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h4
              className="font-mono-accent uppercase-spaced text-xs mb-6"
              style={{ color: "#C9A84C" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    data-ocid={`footer.link.${link.label.toLowerCase()}`}
                    className="font-body text-sm transition-smooth"
                    style={{ color: "#8A8A8A" }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.color = "#C9A84C";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.color = "#8A8A8A";
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Services */}
          <div>
            <h4
              className="font-mono-accent uppercase-spaced text-xs mb-6"
              style={{ color: "#C9A84C" }}
            >
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    data-ocid={`footer.service.${service.toLowerCase().replace(/\s+/g, "_")}`}
                    className="font-body text-sm transition-smooth"
                    style={{ color: "#8A8A8A" }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.color = "#C9A84C";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.color = "#8A8A8A";
                    }}
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact + Social */}
          <div>
            <h4
              className="font-mono-accent uppercase-spaced text-xs mb-6"
              style={{ color: "#C9A84C" }}
            >
              Get In Touch
            </h4>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <MapPin
                  size={14}
                  className="mt-0.5 shrink-0"
                  style={{ color: "#C9A84C" }}
                />
                <span
                  className="font-body text-sm"
                  style={{ color: "#8A8A8A" }}
                >
                  Dehradun, Uttarakhand, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  size={14}
                  className="shrink-0"
                  style={{ color: "#C9A84C" }}
                />
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="font-body text-sm transition-smooth"
                  style={{ color: "#8A8A8A" }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = "#C9A84C";
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color = "#8A8A8A";
                  }}
                >
                  +91 XXXXXXXXXX
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  size={14}
                  className="shrink-0"
                  style={{ color: "#C9A84C" }}
                />
                <a
                  href="mailto:contact@rbproduction.in"
                  className="font-body text-sm transition-smooth"
                  style={{ color: "#8A8A8A" }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = "#C9A84C";
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color = "#8A8A8A";
                  }}
                >
                  contact@rbproduction.in
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Globe
                  size={14}
                  className="shrink-0"
                  style={{ color: "#C9A84C" }}
                />
                <a
                  href="https://rb-production.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm transition-smooth"
                  style={{ color: "#8A8A8A" }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = "#C9A84C";
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color = "#8A8A8A";
                  }}
                >
                  rb-production.vercel.app
                </a>
              </li>
            </ul>

            {/* Social icons */}
            <div className="flex items-center gap-4">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  data-ocid={`footer.social.${label.toLowerCase()}`}
                  className="w-8 h-8 flex items-center justify-center rounded-full border transition-smooth"
                  style={{
                    borderColor: "rgba(201,168,76,0.3)",
                    color: "#8A8A8A",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "#C9A84C";
                    el.style.color = "#C9A84C";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(201,168,76,0.3)";
                    el.style.color = "#8A8A8A";
                  }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{ borderTop: "1px solid rgba(201,168,76,0.1)" }}
        className="py-6"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="font-body text-xs text-center sm:text-left"
            style={{ color: "#8A8A8A" }}
          >
            © {year} Raturi Brothers Enterprise. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="font-body text-xs transition-smooth cursor-default"
              style={{
                color: "#8A8A8A",
                background: "none",
                border: "none",
                padding: 0,
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = "#C9A84C";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = "#8A8A8A";
              }}
            >
              Privacy Policy
            </button>
            <span style={{ color: "#8A8A8A", opacity: 0.4 }}>|</span>
            <button
              type="button"
              className="font-body text-xs transition-smooth cursor-default"
              style={{
                color: "#8A8A8A",
                background: "none",
                border: "none",
                padding: 0,
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = "#C9A84C";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = "#8A8A8A";
              }}
            >
              Terms of Service
            </button>
            <span style={{ color: "#8A8A8A", opacity: 0.4 }}>|</span>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs transition-smooth"
              style={{ color: "#8A8A8A" }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = "#C9A84C";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = "#8A8A8A";
              }}
            >
              Built with caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
