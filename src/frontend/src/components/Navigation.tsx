import { Briefcase, Home, Image, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

const bottomNavLinks = [
  { to: "/", label: "Home", icon: Home },
  { to: "/portfolio", label: "Portfolio", icon: Image },
  { to: "/services", label: "Services", icon: Briefcase },
  { to: "/contact", label: "Contact", icon: Phone },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* Desktop / Mobile Top Nav */}
      <header
        data-ocid="nav.header"
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backdropFilter: scrolled ? "blur(20px)" : "none",
          backgroundColor: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
          borderBottom: scrolled
            ? "1px solid rgba(201,168,76,0.2)"
            : "1px solid transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
            data-ocid="nav.logo_link"
          >
            <span
              className="font-display font-bold text-3xl leading-none transition-smooth"
              style={{ color: "#C9A84C" }}
            >
              RB
            </span>
            <span
              className="font-mono-accent uppercase-spaced text-xs hidden sm:block"
              style={{ color: "#F5F0E8", opacity: 0.75 }}
            >
              PRODUCTION
            </span>
          </Link>

          {/* Center links — desktop */}
          <nav
            className="hidden lg:flex items-center gap-8"
            data-ocid="nav.desktop_links"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                data-ocid={`nav.link.${link.label.toLowerCase().replace(" ", "_")}`}
                className={({ isActive }) =>
                  `font-body text-sm uppercase-spaced transition-smooth ${
                    isActive ? "text-gold" : "hover:text-gold"
                  }`
                }
                style={({ isActive }) => ({
                  color: isActive ? "#C9A84C" : "#F5F0E8",
                  opacity: isActive ? 1 : 0.75,
                })}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right CTA */}
          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              data-ocid="nav.book_call_button"
              className="hidden lg:flex items-center px-5 py-2 text-sm font-mono-accent uppercase-spaced transition-smooth border group"
              style={{
                borderColor: "#C9A84C",
                color: "#C9A84C",
                backgroundColor: "transparent",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor =
                  "#C9A84C";
                (e.currentTarget as HTMLElement).style.color = "#0A0A0A";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor =
                  "transparent";
                (e.currentTarget as HTMLElement).style.color = "#C9A84C";
              }}
            >
              Book a Call
            </Link>

            {/* Hamburger — mobile */}
            <button
              type="button"
              data-ocid="nav.hamburger_button"
              className="lg:hidden p-2"
              style={{ color: "#F5F0E8" }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            data-ocid="nav.mobile_menu"
            className="fixed inset-0 z-40 flex flex-col items-center justify-center lg:hidden"
            style={{ backgroundColor: "#0A0A0A" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setMenuOpen(false)}
                    data-ocid={`nav.mobile_link.${link.label.toLowerCase().replace(" ", "_")}`}
                    className={({ isActive }) =>
                      `font-display text-4xl font-semibold transition-smooth ${isActive ? "" : ""}`
                    }
                    style={({ isActive }) => ({
                      color: isActive ? "#C9A84C" : "#F5F0E8",
                    })}
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.4 }}
                className="mt-4"
              >
                <Link
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                  data-ocid="nav.mobile_book_button"
                  className="px-8 py-3 font-mono-accent uppercase-spaced text-sm border"
                  style={{ borderColor: "#C9A84C", color: "#C9A84C" }}
                >
                  Book a Call
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom navigation bar — mobile only */}
      <nav
        data-ocid="nav.bottom_bar"
        className="fixed bottom-0 left-0 right-0 z-40 flex lg:hidden"
        style={{
          backgroundColor: "#0A0A0A",
          borderTop: "1px solid rgba(201,168,76,0.15)",
        }}
      >
        {bottomNavLinks.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              data-ocid={`nav.bottom.${link.label.toLowerCase()}`}
              className="flex-1 flex flex-col items-center justify-center py-3 gap-1 transition-smooth"
              style={({ isActive }) => ({
                color: isActive ? "#C9A84C" : "#8A8A8A",
              })}
            >
              <Icon size={20} strokeWidth={1.5} />
              <span className="font-mono-accent text-[10px] uppercase tracking-wide">
                {link.label}
              </span>
            </NavLink>
          );
        })}
      </nav>
    </>
  );
}
