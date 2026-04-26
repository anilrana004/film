import { motion } from "motion/react";

interface SocialLink {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const InstagramIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);

const YouTubeIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon
      points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
      fill="currentColor"
      stroke="none"
    />
  </svg>
);

const LinkedInIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const VimeoIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21.26 7.24c-.08 1.86-1.38 4.4-3.9 7.6-2.6 3.34-4.8 5-6.6 5-1.1 0-2.06-1.04-2.84-3.12L6.64 11.4C6.06 9.32 5.44 8.28 4.8 8.28c-.16 0-.68.32-1.58.94L2 7.98c1-.88 1.98-1.76 2.92-2.64 1.32-1.14 2.3-1.74 2.96-1.8 1.56-.14 2.52.9 2.88 3.14.4 2.4.66 3.9.82 4.48.44 2.04.94 3.06 1.48 3.06.42 0 1.06-.66 1.9-1.98.84-1.32 1.3-2.32 1.36-3.02.12-1.14-.33-1.72-1.36-1.72-.48 0-.98.12-1.5.34.98-3.24 2.88-4.82 5.68-4.72 2.06.06 3.04 1.4 2.92 4.12z" />
  </svg>
);

const socialLinks: SocialLink[] = [
  { label: "Instagram", href: "#", icon: <InstagramIcon /> },
  { label: "YouTube", href: "#", icon: <YouTubeIcon /> },
  { label: "LinkedIn", href: "#", icon: <LinkedInIcon /> },
  { label: "Vimeo", href: "#", icon: <VimeoIcon /> },
];

export default function FloatingSocialIcons() {
  return (
    <motion.div
      className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-0"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 1.2 }}
      data-ocid="social.floating_panel"
    >
      {/* Top line */}
      <div
        className="w-px mb-4"
        style={{
          height: "48px",
          background: "linear-gradient(to bottom, transparent, #C9A84C)",
          opacity: 0.6,
        }}
      />

      {/* Icons */}
      <div className="flex flex-col gap-2">
        {socialLinks.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            data-ocid={`social.${link.label.toLowerCase()}_link`}
            className="group relative flex items-center"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 1.4 + i * 0.08 }}
          >
            {/* Hover label — slides out to the right of the icon */}
            <span
              className="absolute left-12 font-mono-accent uppercase whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-4px] group-hover:translate-x-0"
              style={{
                fontSize: "10px",
                letterSpacing: "0.15em",
                color: "#C9A84C",
              }}
            >
              {link.label}
            </span>

            {/* Icon button */}
            <div
              className="flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{
                width: "40px",
                height: "40px",
                background: "rgba(17,17,17,0.85)",
                border: "1px solid rgba(201,168,76,0.15)",
                borderRadius: "2px",
                color: "rgba(245,240,232,0.55)",
                backdropFilter: "blur(8px)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "#C9A84C";
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(201,168,76,0.5)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 0 16px rgba(201,168,76,0.2)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color =
                  "rgba(245,240,232,0.55)";
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(201,168,76,0.15)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              {link.icon}
            </div>
          </motion.a>
        ))}
      </div>

      {/* Bottom line */}
      <div
        className="w-px mt-4"
        style={{
          height: "48px",
          background: "linear-gradient(to bottom, #C9A84C, transparent)",
          opacity: 0.6,
        }}
      />
    </motion.div>
  );
}
