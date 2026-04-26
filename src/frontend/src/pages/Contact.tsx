import { useActor } from "@caffeineai/core-infrastructure";
import {
  CheckCircle,
  Facebook,
  Globe,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { toast } from "sonner";
import { createActor } from "../backend";
import {
  fadeLeftVariants,
  fadeRightVariants,
  fadeUpVariants,
  staggerContainerVariants,
  viewportOnce,
} from "../lib/animations";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  budget: string;
  description: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  description?: string;
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const inputStyle: React.CSSProperties = {
  backgroundColor: "#111111",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "#F5F0E8",
  borderRadius: "2px",
  width: "100%",
  padding: "12px 16px",
  fontFamily: "var(--font-body)",
  fontSize: "14px",
  outline: "none",
  transition: "border-color 0.2s ease",
};

const selectStyle: React.CSSProperties = {
  ...inputStyle,
  appearance: "none",
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23C9A84C' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 16px center",
  paddingRight: "40px",
  cursor: "pointer",
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(data.email)) {
    errors.email = "Enter a valid email address";
  }
  if (!data.phone.trim()) {
    errors.phone = "Phone number is required";
  } else if (data.phone.replace(/\D/g, "").length !== 10) {
    errors.phone = "Phone must be exactly 10 digits";
  }
  if (!data.service || data.service === "select")
    errors.service = "Please select a service";
  if (!data.budget || data.budget === "select")
    errors.budget = "Please select a budget range";
  if (!data.description.trim())
    errors.description = "Please describe your project";
  return errors;
}

// ─── Field Error ──────────────────────────────────────────────────────────────

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p
      className="mt-1 text-xs"
      style={{ color: "#C0392B", fontFamily: "var(--font-body)" }}
      data-ocid="contact.field_error"
    >
      {message}
    </p>
  );
}

// ─── Success State ────────────────────────────────────────────────────────────

function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center text-center py-16"
      data-ocid="contact.success_state"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="mb-6"
      >
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{
            border: "2px solid #C9A84C",
            backgroundColor: "rgba(201,168,76,0.1)",
          }}
        >
          <CheckCircle size={40} style={{ color: "#C9A84C" }} />
        </div>
      </motion.div>
      <h3
        className="font-display mb-3"
        style={{ fontSize: "32px", color: "#F5F0E8" }}
      >
        Thank You!
      </h3>
      <p
        className="mb-8"
        style={{
          fontSize: "16px",
          color: "#8A8A8A",
          fontFamily: "var(--font-body)",
        }}
      >
        We'll be in touch within 24 hours.
      </p>
      <button
        type="button"
        onClick={onReset}
        style={{
          color: "#C9A84C",
          fontFamily: "var(--font-body)",
          fontSize: "14px",
        }}
        className="uppercase-spaced text-xs hover:opacity-70 transition-opacity"
        data-ocid="contact.submit_another_button"
      >
        Submit Another Enquiry →
      </button>
    </motion.div>
  );
}

// ─── Contact Form ─────────────────────────────────────────────────────────────

function ContactForm() {
  const { actor } = useActor(createActor);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service: "select",
    date: "",
    budget: "select",
    description: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleFocusStyle(
    e: React.FocusEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    e.target.style.borderColor = "#C9A84C";
  }
  function handleBlurStyle(
    e: React.FocusEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    e.target.style.borderColor = "rgba(255,255,255,0.1)";
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    try {
      if (actor) {
        await actor.submitEnquiry(
          formData.name,
          formData.email,
          formData.phone.replace(/\D/g, ""),
          formData.service,
          formData.date,
          formData.budget,
          formData.description,
        );
      }
    } catch (err) {
      console.error("Backend submitEnquiry failed:", err);
    } finally {
      setLoading(false);
      setSubmitted(true);
      toast.success("Enquiry submitted! We'll be in touch within 24 hours.", {
        duration: 5000,
      });
    }
  }

  function handleReset() {
    setSubmitted(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "select",
      date: "",
      budget: "select",
      description: "",
    });
    setErrors({});
  }

  if (submitted) return <SuccessState onReset={handleReset} />;

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2
        className="font-display mb-8"
        style={{ fontSize: "32px", color: "#F5F0E8" }}
      >
        Send Us a Message
      </h2>

      {/* Name */}
      <div className="mb-5">
        <label
          htmlFor="name"
          className="block mb-2 uppercase-spaced"
          style={{
            fontSize: "11px",
            color: "#C9A84C",
            fontFamily: "var(--font-mono)",
          }}
        >
          Your Name *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          onFocus={handleFocusStyle}
          onBlur={handleBlurStyle}
          placeholder="Your full name"
          style={{
            ...inputStyle,
            borderColor: errors.name ? "#C0392B" : "rgba(255,255,255,0.1)",
          }}
          data-ocid="contact.name.input"
        />
        <FieldError message={errors.name} />
      </div>

      {/* Email + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label
            htmlFor="email"
            className="block mb-2 uppercase-spaced"
            style={{
              fontSize: "11px",
              color: "#C9A84C",
              fontFamily: "var(--font-mono)",
            }}
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            onFocus={handleFocusStyle}
            onBlur={handleBlurStyle}
            placeholder="your@email.com"
            style={{
              ...inputStyle,
              borderColor: errors.email ? "#C0392B" : "rgba(255,255,255,0.1)",
            }}
            data-ocid="contact.email.input"
          />
          <FieldError message={errors.email} />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block mb-2 uppercase-spaced"
            style={{
              fontSize: "11px",
              color: "#C9A84C",
              fontFamily: "var(--font-mono)",
            }}
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            onFocus={handleFocusStyle}
            onBlur={handleBlurStyle}
            placeholder="+91 XXXXXXXXXX"
            style={{
              ...inputStyle,
              borderColor: errors.phone ? "#C0392B" : "rgba(255,255,255,0.1)",
            }}
            data-ocid="contact.phone.input"
          />
          <FieldError message={errors.phone} />
        </div>
      </div>

      {/* Service */}
      <div className="mb-5">
        <label
          htmlFor="service"
          className="block mb-2 uppercase-spaced"
          style={{
            fontSize: "11px",
            color: "#C9A84C",
            fontFamily: "var(--font-mono)",
          }}
        >
          Service Needed *
        </label>
        <select
          id="service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          onFocus={handleFocusStyle}
          onBlur={handleBlurStyle}
          style={{
            ...selectStyle,
            borderColor: errors.service ? "#C0392B" : "rgba(255,255,255,0.1)",
          }}
          data-ocid="contact.service.select"
        >
          <option value="select" disabled>
            Select a service
          </option>
          <option value="Wedding Film">Wedding Film</option>
          <option value="Corporate Film">Corporate Film</option>
          <option value="Event Coverage">Event Coverage</option>
          <option value="Documentary">Documentary</option>
          <option value="Commercial Photography">Commercial Photography</option>
          <option value="Music Video">Music Video</option>
          <option value="Other">Other</option>
        </select>
        <FieldError message={errors.service} />
      </div>

      {/* Date + Budget */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label
            htmlFor="date"
            className="block mb-2 uppercase-spaced"
            style={{
              fontSize: "11px",
              color: "#C9A84C",
              fontFamily: "var(--font-mono)",
            }}
          >
            Project Date / Timeline
          </label>
          <input
            id="date"
            name="date"
            type="text"
            value={formData.date}
            onChange={handleChange}
            onFocus={handleFocusStyle}
            onBlur={handleBlurStyle}
            placeholder="e.g. March 2025 or Dec 15, 2025"
            style={inputStyle}
            data-ocid="contact.date.input"
          />
        </div>
        <div>
          <label
            htmlFor="budget"
            className="block mb-2 uppercase-spaced"
            style={{
              fontSize: "11px",
              color: "#C9A84C",
              fontFamily: "var(--font-mono)",
            }}
          >
            Estimated Budget *
          </label>
          <select
            id="budget"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            onFocus={handleFocusStyle}
            onBlur={handleBlurStyle}
            style={{
              ...selectStyle,
              borderColor: errors.budget ? "#C0392B" : "rgba(255,255,255,0.1)",
            }}
            data-ocid="contact.budget.select"
          >
            <option value="select" disabled>
              Select a range
            </option>
            <option value="Under ₹25,000">Under ₹25,000</option>
            <option value="₹25K–₹75K">₹25K–₹75K</option>
            <option value="₹75K–₹1.5L">₹75K–₹1.5L</option>
            <option value="₹1.5L+">₹1.5L+</option>
            <option value="Let's Discuss">Let's Discuss</option>
          </select>
          <FieldError message={errors.budget} />
        </div>
      </div>

      {/* Description */}
      <div className="mb-8">
        <label
          htmlFor="description"
          className="block mb-2 uppercase-spaced"
          style={{
            fontSize: "11px",
            color: "#C9A84C",
            fontFamily: "var(--font-mono)",
          }}
        >
          Tell Us About Your Project *
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          value={formData.description}
          onChange={handleChange}
          onFocus={handleFocusStyle}
          onBlur={handleBlurStyle}
          placeholder="Describe your project, vision, specific requirements, or any questions you have..."
          style={{
            ...inputStyle,
            resize: "vertical",
            borderColor: errors.description
              ? "#C0392B"
              : "rgba(255,255,255,0.1)",
          }}
          data-ocid="contact.description.textarea"
        />
        <FieldError message={errors.description} />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-3 transition-smooth"
        style={{
          backgroundColor: loading ? "rgba(201,168,76,0.7)" : "#C9A84C",
          color: "#0A0A0A",
          padding: "16px 24px",
          fontFamily: "var(--font-display)",
          fontSize: "16px",
          fontWeight: 600,
          borderRadius: "2px",
          cursor: loading ? "not-allowed" : "pointer",
          border: "none",
          letterSpacing: "0.05em",
        }}
        data-ocid="contact.submit_button"
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Submitting…
          </>
        ) : (
          "Submit Enquiry"
        )}
      </button>
    </form>
  );
}

// ─── Contact Info ─────────────────────────────────────────────────────────────

function ContactInfo() {
  return (
    <div
      className="h-fit"
      style={{
        backgroundColor: "#111111",
        border: "1px solid rgba(201,168,76,0.1)",
        borderRadius: "2px",
        padding: "32px",
      }}
    >
      {/* Header */}
      <p
        className="uppercase-spaced mb-1"
        style={{
          fontSize: "11px",
          color: "#C9A84C",
          fontFamily: "var(--font-mono)",
        }}
      >
        Raturi Brothers Enterprise
      </p>
      <h3
        className="font-display"
        style={{ fontSize: "24px", color: "#F5F0E8" }}
      >
        RB Production
      </h3>

      {/* Contact Details */}
      <div className="mt-6 space-y-4">
        {[
          {
            icon: (
              <MapPin size={18} style={{ color: "#C9A84C", flexShrink: 0 }} />
            ),
            text: "Dehradun, Uttarakhand, India",
            href: null,
            color: "#8A8A8A",
          },
          {
            icon: (
              <Phone size={18} style={{ color: "#C9A84C", flexShrink: 0 }} />
            ),
            text: "+91 XXXXXXXXXX",
            href: "tel:+91XXXXXXXXXX",
            color: "#F5F0E8",
          },
          {
            icon: (
              <Mail size={18} style={{ color: "#C9A84C", flexShrink: 0 }} />
            ),
            text: "contact@rbproduction.in",
            href: "mailto:contact@rbproduction.in",
            color: "#F5F0E8",
          },
          {
            icon: (
              <Globe size={18} style={{ color: "#C9A84C", flexShrink: 0 }} />
            ),
            text: "rb-production.vercel.app",
            href: null,
            color: "#8A8A8A",
          },
        ].map((item) => (
          <div key={item.text} className="flex items-start gap-3">
            {item.icon}
            {item.href ? (
              <a
                href={item.href}
                style={{
                  color: item.color,
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  lineHeight: 1.5,
                }}
                className="hover:text-gold transition-colors duration-200"
              >
                {item.text}
              </a>
            ) : (
              <span
                style={{
                  color: item.color,
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  lineHeight: 1.5,
                }}
              >
                {item.text}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Business Hours */}
      <div className="mt-8">
        <p
          className="uppercase-spaced mb-3"
          style={{
            fontSize: "11px",
            color: "#C9A84C",
            fontFamily: "var(--font-mono)",
          }}
        >
          Business Hours
        </p>
        <p
          style={{
            fontSize: "14px",
            color: "#8A8A8A",
            fontFamily: "var(--font-body)",
            lineHeight: 1.8,
          }}
        >
          Monday–Saturday: 9:00 AM – 7:00 PM
        </p>
        <p
          style={{
            fontSize: "14px",
            color: "#8A8A8A",
            fontFamily: "var(--font-body)",
            lineHeight: 1.8,
          }}
        >
          Sunday: By Appointment
        </p>
      </div>

      {/* WhatsApp CTA */}
      <a
        href="https://wa.me/91XXXXXXXXXX"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 flex items-center justify-center gap-3 w-full transition-smooth"
        style={{
          backgroundColor: "#25D366",
          color: "#fff",
          padding: "14px 20px",
          borderRadius: "2px",
          fontFamily: "var(--font-body)",
          fontSize: "14px",
          fontWeight: 500,
          textDecoration: "none",
        }}
        data-ocid="contact.whatsapp_button"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          width="18"
          height="18"
          aria-hidden="true"
          role="img"
        >
          <title>WhatsApp</title>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.12 1.526 5.853L0 24l6.31-1.504A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.784 9.784 0 01-5.032-1.39l-.36-.215-3.745.893.924-3.65-.235-.375A9.755 9.755 0 012.182 12C2.182 6.575 6.575 2.182 12 2.182S21.818 6.575 21.818 12 17.425 21.818 12 21.818z" />
        </svg>
        WhatsApp Us Directly
      </a>

      {/* Social Links */}
      <div className="mt-8">
        <p
          className="uppercase-spaced mb-4"
          style={{
            fontSize: "11px",
            color: "#C9A84C",
            fontFamily: "var(--font-mono)",
          }}
        >
          Follow Us
        </p>
        <div className="flex items-center gap-3">
          {[
            {
              icon: <Instagram size={16} />,
              label: "Instagram",
              href: "https://instagram.com/rbproduction",
            },
            {
              icon: <Youtube size={16} />,
              label: "YouTube",
              href: "https://youtube.com/rbproduction",
            },
            {
              icon: <Linkedin size={16} />,
              label: "LinkedIn",
              href: "https://linkedin.com/company/rbproduction",
            },
            {
              icon: <Facebook size={16} />,
              label: "Facebook",
              href: "https://facebook.com/rbproduction",
            },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-10 h-10 flex items-center justify-center rounded-full transition-smooth"
              style={{
                border: "1px solid #C9A84C",
                color: "#C9A84C",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                  "#C9A84C";
                (e.currentTarget as HTMLAnchorElement).style.color = "#0A0A0A";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                  "transparent";
                (e.currentTarget as HTMLAnchorElement).style.color = "#C9A84C";
              }}
              data-ocid={`contact.social.${s.label.toLowerCase()}_link`}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Map */}
      <div className="mt-8">
        <p
          className="uppercase-spaced mb-4"
          style={{
            fontSize: "11px",
            color: "#C9A84C",
            fontFamily: "var(--font-mono)",
          }}
        >
          Find Us
        </p>
        <div
          className="overflow-hidden"
          style={{
            borderRadius: "2px",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110977.31552789547!2d77.93515834999999!3d30.316496449999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3908d7c6f0f6da39%3A0xa1c75bbc8a00d944!2sDehradun%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1701234567890!5m2!1sen!2sin"
            width="100%"
            height="300"
            style={{
              border: 0,
              display: "block",
              filter:
                "invert(0.9) hue-rotate(180deg) brightness(0.85) saturate(0.8)",
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="RB Production — Dehradun Location"
          />
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>
          Contact RB Production | Book Your Film or Photography Project
        </title>
        <meta
          name="description"
          content="Get in touch with RB Production for wedding films, corporate videos, documentaries, or photography. Based in Dehradun, serving pan-India."
        />
        <meta
          property="og:title"
          content="Contact RB Production | Book Your Film or Photography Project"
        />
        <meta
          property="og:description"
          content="Get in touch with RB Production for wedding films, corporate videos, documentaries, or photography. Based in Dehradun, serving pan-India."
        />
      </Helmet>

      {/* Page Header */}
      <section
        className="py-24"
        style={{ backgroundColor: "#111111" }}
        data-ocid="contact.page"
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-center"
          >
            <motion.p
              variants={fadeUpVariants}
              className="uppercase-spaced mb-4"
              style={{
                fontSize: "12px",
                color: "#C9A84C",
                fontFamily: "var(--font-mono)",
              }}
            >
              Contact
            </motion.p>
            <motion.h1
              variants={fadeUpVariants}
              className="font-display mb-5"
              style={{
                fontSize: "clamp(36px, 5vw, 56px)",
                color: "#F5F0E8",
                lineHeight: 1.1,
              }}
            >
              Let's Make Something Great.
            </motion.h1>
            <motion.p
              variants={fadeUpVariants}
              style={{
                fontSize: "18px",
                color: "#8A8A8A",
                fontFamily: "var(--font-body)",
                maxWidth: "480px",
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              Tell us about your project — we'll respond within 24 hours.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Two-Column Layout */}
      <section className="py-20" style={{ backgroundColor: "#0A0A0A" }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left — Form */}
            <motion.div
              variants={fadeLeftVariants}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <ContactForm />
            </motion.div>

            {/* Right — Info */}
            <motion.div
              variants={fadeRightVariants}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <ContactInfo />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
