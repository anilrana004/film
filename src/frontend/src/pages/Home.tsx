import {
  Aperture,
  Briefcase,
  Calendar,
  ChevronDown,
  ChevronRight,
  Film,
  Heart,
  Music,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import FloatingSocialIcons from "../components/FloatingSocialIcons";
import {
  caseStudies,
  portfolioProjects,
  services,
  testimonials,
} from "../data";
import {
  fadeLeftVariants,
  fadeRightVariants,
  fadeUpVariants,
  scaleInVariants,
  staggerContainerVariants,
  viewportOnce,
} from "../lib/animations";
import { cinematicStyle } from "../lib/imageFilter";

// ─── Icon Map ────────────────────────────────────────────────────────────────
const iconMap: Record<string, React.ReactNode> = {
  Heart: <Heart size={24} style={{ color: "#C9A84C" }} />,
  Briefcase: <Briefcase size={24} style={{ color: "#C9A84C" }} />,
  Calendar: <Calendar size={24} style={{ color: "#C9A84C" }} />,
  Film: <Film size={24} style={{ color: "#C9A84C" }} />,
  Aperture: <Aperture size={24} style={{ color: "#C9A84C" }} />,
  Music: <Music size={24} style={{ color: "#C9A84C" }} />,
};

// ─── Count-up Hook ────────────────────────────────────────────────────────────
function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / (duration * 1000), 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);
  return count;
}

// ─── Stat Item ────────────────────────────────────────────────────────────────
function StatItem({
  value,
  suffix,
  label,
  isLast,
}: {
  value: number;
  suffix: string;
  label: string;
  isLast?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const count = useCountUp(value, 2, inView);
  return (
    <div
      ref={ref}
      data-ocid="stats.item"
      className={`flex flex-col items-center justify-center py-10 px-6 ${
        !isLast ? "border-r border-white/10" : ""
      }`}
    >
      <span
        className="font-display leading-none mb-3"
        style={{
          color: "#C9A84C",
          fontSize: "clamp(40px, 6vw, 64px)",
        }}
      >
        {count}
        {suffix}
      </span>
      <span
        className="font-body uppercase text-center"
        style={{
          color: "#8A8A8A",
          fontSize: "13px",
          letterSpacing: "0.1em",
        }}
      >
        {label}
      </span>
    </div>
  );
}

// ─── Process Step ─────────────────────────────────────────────────────────────
const processSteps = [
  {
    n: 1,
    title: "Discovery Call",
    body: "We understand your vision, occasion, deliverables, and timeline. No templates — every project is a blank canvas.",
  },
  {
    n: 2,
    title: "Creative Brief & Concept",
    body: "Our team builds a mood board, shot list, and production plan tailored exactly to your project.",
  },
  {
    n: 3,
    title: "Production Day(s)",
    body: "Our crew arrives equipped and fully prepared. Every shot is intentional. Every moment is protected.",
  },
  {
    n: 4,
    title: "Post-Production",
    body: "Color grading, sound design, music licensing, editing — our editing suite works until you say 'perfect.'",
  },
  {
    n: 5,
    title: "Delivery & Support",
    body: "You receive final files in all formats needed for online, broadcast, print, or social — plus ongoing support.",
  },
];

// ─── Featured Portfolio Images ────────────────────────────────────────────────
const featuredImages = [
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80",
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80",
];

// ─── Testimonial Card ─────────────────────────────────────────────────────────
function TestimonialCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <div
      className="flex-shrink-0 p-6 flex flex-col gap-4"
      style={{
        width: "340px",
        background: "rgba(24,24,24,0.9)",
        border: "1px solid rgba(201,168,76,0.12)",
        borderRadius: "2px",
      }}
    >
      {/* Stars */}
      <div className="flex gap-1" aria-label="5 stars">
        {["s1", "s2", "s3", "s4", "s5"].map((k) => (
          <span key={k} style={{ color: "#C9A84C", fontSize: "14px" }}>
            ★
          </span>
        ))}
      </div>
      {/* Quote */}
      <p
        className="font-body italic flex-1"
        style={{
          color: "rgba(245,240,232,0.75)",
          fontSize: "14px",
          lineHeight: 1.7,
        }}
      >
        "{t.quote}"
      </p>
      {/* Author */}
      <div
        className="flex items-center gap-3 pt-2"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <img
          src={t.avatar}
          alt={t.name}
          className="rounded-full flex-shrink-0"
          style={{
            width: "40px",
            height: "40px",
            objectFit: "cover",
            filter: "brightness(0.9)",
          }}
          loading="lazy"
        />
        <div className="min-w-0">
          <p
            className="font-body font-medium truncate"
            style={{ color: "#F5F0E8", fontSize: "14px" }}
          >
            {t.name}
          </p>
          <p
            className="font-body truncate"
            style={{ color: "#C9A84C", fontSize: "12px" }}
          >
            {t.title}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
export default function Home() {
  // Portfolio drag scroll
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef(0);
  const scrollStart = useRef(0);

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = e.pageX;
    scrollStart.current = carouselRef.current?.scrollLeft ?? 0;
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !carouselRef.current) return;
    carouselRef.current.scrollLeft =
      scrollStart.current - (e.pageX - dragStart.current);
  };
  const onMouseUp = () => setIsDragging(false);

  // Duplicate testimonials for seamless loop
  const row1 = [...testimonials, ...testimonials];
  const row2 = [
    ...testimonials.slice(6),
    ...testimonials.slice(0, 6),
    ...testimonials.slice(6),
    ...testimonials.slice(0, 6),
  ];

  return (
    <>
      {/* ── SEO ─────────────────────────────────────────── */}
      <Helmet>
        <title>
          RB Production | Cinematic Films &amp; Photography — Dehradun,
          Uttarakhand
        </title>
        <meta
          name="description"
          content="Raturi Brothers Enterprise — premium video production, wedding films, corporate brand films, documentaries, and event coverage based in Dehradun, Uttarakhand. Trusted by 200+ clients."
        />
        <meta
          property="og:title"
          content="RB Production | Cinematic Films & Photography"
        />
        <meta
          property="og:description"
          content="Uttarakhand's premier cinematic production house. Documentaries. Brand Films. Weddings. Events."
        />
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "RB Production — Raturi Brothers Enterprise",
            "description": "Cinematic production house offering wedding films, corporate videos, documentaries, and event coverage.",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Dehradun",
              "addressRegion": "Uttarakhand",
              "addressCountry": "IN"
            },
            "telephone": "+91XXXXXXXXXX",
            "url": "https://rb-production.vercel.app",
            "sameAs": [
              "https://www.instagram.com/rbproduction",
              "https://www.youtube.com/rbproduction"
            ]
          }
        `}</script>
      </Helmet>

      {/* ── FLOATING SOCIAL ICONS ────────────────────────── */}
      <FloatingSocialIcons />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        data-ocid="hero.section"
        className="relative w-full overflow-hidden"
        style={{ minHeight: "100vh" }}
      >
        {/* Background image with Ken Burns */}
        <div
          className="absolute inset-0 ken-burns"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.7) contrast(1.05) saturate(0.9)",
          }}
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.4) 0%, rgba(10,10,10,0.6) 60%, rgba(10,10,10,0.92) 100%)",
          }}
        />

        {/* Large RB watermark */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          aria-hidden="true"
        >
          <span
            className="font-display"
            style={{
              fontSize: "30vw",
              color: "rgba(201,168,76,0.04)",
              lineHeight: 1,
              userSelect: "none",
            }}
          >
            RB
          </span>
        </div>

        {/* Hero content */}
        <div
          className="relative z-10 flex flex-col justify-end h-full px-4 sm:px-8 lg:px-16 pb-24 lg:pb-32"
          style={{ minHeight: "100vh" }}
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainerVariants}
            className="max-w-3xl"
          >
            {/* Super label */}
            <motion.p
              variants={fadeUpVariants}
              className="font-mono-accent uppercase mb-6"
              style={{
                color: "#C9A84C",
                fontSize: "12px",
                letterSpacing: "0.2em",
              }}
            >
              DEHRADUN, UTTARAKHAND — EST. 2018
            </motion.p>

            {/* Headline */}
            <div
              className="font-display leading-none mb-6"
              style={{
                fontSize: "clamp(52px, 8vw, 96px)",
                color: "#F5F0E8",
                lineHeight: 1.05,
              }}
            >
              {["Where Stories", "Come Alive", "on Screen."].map((line, i) => (
                <motion.div
                  key={line}
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.8,
                        ease: [0.22, 1, 0.36, 1],
                        delay: i * 0.12,
                      },
                    },
                  }}
                >
                  {line}
                </motion.div>
              ))}
            </div>

            {/* Sub-headline */}
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, delay: 0.5 },
                },
              }}
              className="font-body mb-10"
              style={{
                fontSize: "18px",
                color: "rgba(245,240,232,0.72)",
                lineHeight: 1.7,
                maxWidth: "560px",
              }}
            >
              RB Production — Award-Winning Multimedia Production House.
              Documentaries. Brand Films. Weddings. Events. We tell stories that
              endure.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, delay: 0.7 },
                },
              }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/portfolio"
                data-ocid="hero.primary_button"
                className="font-body font-medium transition-smooth"
                style={{
                  background: "#C9A84C",
                  color: "#0A0A0A",
                  padding: "16px 32px",
                  borderRadius: "2px",
                  fontSize: "15px",
                  textDecoration: "none",
                  display: "inline-block",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#dbbe6a";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#C9A84C";
                }}
              >
                View Our Work
              </Link>
              <Link
                to="/contact"
                data-ocid="hero.secondary_button"
                className="font-body font-medium transition-smooth"
                style={{
                  background: "transparent",
                  color: "#C9A84C",
                  padding: "16px 32px",
                  borderRadius: "2px",
                  fontSize: "15px",
                  border: "1px solid #C9A84C",
                  textDecoration: "none",
                  display: "inline-block",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#C9A84C";
                  (e.currentTarget as HTMLElement).style.color = "#0A0A0A";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "transparent";
                  (e.currentTarget as HTMLElement).style.color = "#C9A84C";
                }}
              >
                Get a Quote
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 scroll-pulse">
          <ChevronDown size={28} style={{ color: "#C9A84C", opacity: 0.8 }} />
        </div>
      </section>

      {/* ── STATS BAR ────────────────────────────────────── */}
      <section data-ocid="stats.section" style={{ backgroundColor: "#111111" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            <StatItem value={10} suffix="+" label="Years of Excellence" />
            <StatItem value={500} suffix="+" label="Projects Completed" />
            <StatItem value={200} suffix="+" label="Happy Clients" />
            <StatItem value={15} suffix="+" label="Awards Won" isLast />
          </div>
        </div>
      </section>

      {/* ── ABOUT INTRO ──────────────────────────────────── */}
      <section
        data-ocid="about.section"
        className="py-24 lg:py-32"
        style={{ backgroundColor: "#0A0A0A" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: image */}
            <motion.div
              variants={fadeLeftVariants}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="relative"
            >
              <div
                className="relative overflow-hidden"
                style={{
                  boxShadow: "8px 8px 0 0 #C9A84C",
                  border: "2px solid #C9A84C",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80"
                  alt="Film crew working on a cinematic production"
                  className="w-full h-auto block"
                  style={{
                    ...cinematicStyle,
                    aspectRatio: "4/5",
                    objectFit: "cover",
                  }}
                />
              </div>
            </motion.div>

            {/* Right: text */}
            <motion.div
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="space-y-6"
            >
              <motion.p
                variants={fadeUpVariants}
                className="font-mono-accent uppercase"
                style={{
                  color: "#C9A84C",
                  fontSize: "12px",
                  letterSpacing: "0.2em",
                }}
              >
                OUR STORY
              </motion.p>
              <motion.h2
                variants={fadeUpVariants}
                className="font-display"
                style={{
                  fontSize: "clamp(32px, 4vw, 48px)",
                  color: "#F5F0E8",
                  lineHeight: 1.2,
                }}
              >
                25 Years of Cinematic Excellence.
              </motion.h2>
              <motion.p
                variants={fadeUpVariants}
                className="font-body"
                style={{ color: "#8A8A8A", fontSize: "16px", lineHeight: 1.8 }}
              >
                Raturi Brothers Enterprise was founded by two brothers from the
                mountains of Uttarakhand — driven by a single obsession:
                capturing truth on film. What began as a passion project
                covering local cultural festivals has grown into one of North
                India's most trusted cinematic production companies.
              </motion.p>
              <motion.p
                variants={fadeUpVariants}
                className="font-body"
                style={{ color: "#8A8A8A", fontSize: "16px", lineHeight: 1.8 }}
              >
                From intimate weddings in Mussoorie's mist to large-scale
                corporate brand films in Delhi — from government documentaries
                on Himalayan conservation to high-energy music videos — RB
                Production brings the same cinematic precision and emotional
                depth to every frame.
              </motion.p>
              {/* Pull quote */}
              <motion.blockquote
                variants={fadeUpVariants}
                className="pl-5 py-1"
                style={{ borderLeft: "3px solid #C9A84C" }}
              >
                <p
                  className="font-display italic"
                  style={{
                    color: "#C9A84C",
                    fontSize: "18px",
                    lineHeight: 1.5,
                  }}
                >
                  "Every frame we shoot is a promise to our client's vision."
                </p>
              </motion.blockquote>
              {/* Expertise badges */}
              <motion.div
                variants={fadeUpVariants}
                className="flex flex-wrap gap-2 pt-2"
              >
                {[
                  "Cinematography",
                  "Direction",
                  "Post Production",
                  "Branding",
                  "Events",
                ].map((b) => (
                  <span
                    key={b}
                    className="font-mono-accent uppercase"
                    style={{
                      fontSize: "10px",
                      letterSpacing: "0.12em",
                      color: "#C9A84C",
                      border: "1px solid rgba(201,168,76,0.35)",
                      background: "rgba(201,168,76,0.07)",
                      padding: "5px 12px",
                      borderRadius: "2px",
                    }}
                  >
                    {b}
                  </span>
                ))}
              </motion.div>
              <motion.div variants={fadeUpVariants}>
                <Link
                  to="/about"
                  data-ocid="about.link"
                  className="font-body font-medium transition-smooth inline-flex items-center gap-2"
                  style={{ color: "#C9A84C", textDecoration: "none" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.textDecoration =
                      "underline";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.textDecoration =
                      "none";
                  }}
                >
                  Meet the Team →
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────── */}
      <section
        data-ocid="services.section"
        className="py-24 lg:py-32"
        style={{ backgroundColor: "#111111" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mb-16"
          >
            <motion.p
              variants={fadeUpVariants}
              className="font-mono-accent uppercase mb-4"
              style={{
                color: "#C9A84C",
                fontSize: "12px",
                letterSpacing: "0.2em",
              }}
            >
              WHAT WE DO
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="font-display"
              style={{
                fontSize: "clamp(32px, 4vw, 48px)",
                color: "#F5F0E8",
                lineHeight: 1.2,
                maxWidth: "600px",
              }}
            >
              Every Frame. Every Format.
              <br />
              Every Story Worth Telling.
            </motion.h2>
          </motion.div>

          {/* Asymmetric grid */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px"
            style={{ background: "rgba(255,255,255,0.05)" }}
          >
            {services.map((svc, i) => (
              <motion.div
                key={svc.id}
                variants={scaleInVariants}
                data-ocid={`services.item.${i + 1}`}
                className={`group p-8 transition-smooth cursor-pointer ${
                  i < 2 ? "lg:col-span-2" : "lg:col-span-1"
                }`}
                style={{
                  backgroundColor: "#181818",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(201,168,76,0.5)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 0 30px rgba(201,168,76,0.1)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(255,255,255,0.05)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                <div className="mb-5">{iconMap[svc.icon]}</div>
                <h3
                  className="font-display mb-3"
                  style={{ fontSize: "22px", color: "#F5F0E8" }}
                >
                  {svc.title}
                </h3>
                <p
                  className="font-body mb-6 line-clamp-3"
                  style={{
                    color: "#8A8A8A",
                    fontSize: "14px",
                    lineHeight: 1.7,
                  }}
                >
                  {svc.description}
                </p>
                <Link
                  to="/services"
                  data-ocid={`services.link.${i + 1}`}
                  className="inline-flex items-center gap-1 transition-smooth font-body font-medium"
                  style={{
                    color: "#C9A84C",
                    textDecoration: "none",
                    fontSize: "13px",
                  }}
                >
                  Learn More
                  <ChevronRight size={14} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── PORTFOLIO CAROUSEL ───────────────────────────── */}
      <section
        data-ocid="portfolio.section"
        className="py-24 lg:py-32"
        style={{ backgroundColor: "#0A0A0A" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.p
              variants={fadeUpVariants}
              className="font-mono-accent uppercase mb-4"
              style={{
                color: "#C9A84C",
                fontSize: "12px",
                letterSpacing: "0.2em",
              }}
            >
              SELECTED WORK
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="font-display"
              style={{
                fontSize: "clamp(32px, 4vw, 48px)",
                color: "#F5F0E8",
                lineHeight: 1.2,
              }}
            >
              200+ Stories.
              <br />
              Zero Compromises.
            </motion.h2>
          </motion.div>
        </div>

        {/* Horizontal scroll */}
        <div
          ref={carouselRef}
          data-ocid="portfolio.list"
          className="flex gap-4 overflow-x-auto pl-4 sm:pl-8 lg:pl-16 pr-4 pb-4"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            cursor: isDragging ? "grabbing" : "grab",
          }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
        >
          {portfolioProjects.slice(0, 5).map((project, i) => (
            <Link
              key={project.id}
              to="/portfolio"
              data-ocid={`portfolio.item.${i + 1}`}
              className="group relative flex-shrink-0 overflow-hidden block"
              style={{
                minWidth: "350px",
                width: "clamp(350px, 35vw, 500px)",
                aspectRatio: "16/9",
                borderRadius: "2px",
                textDecoration: "none",
              }}
              draggable={false}
            >
              <img
                src={featuredImages[i]}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105"
                style={{
                  ...cinematicStyle,
                  transition: "transform 6s ease-in-out",
                }}
                draggable={false}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,10,10,0.9) 0%, transparent 50%)",
                }}
              />
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth"
                style={{ background: "rgba(10,10,10,0.55)" }}
              >
                <span
                  className="font-display italic"
                  style={{ color: "#C9A84C", fontSize: "20px" }}
                >
                  View Project
                </span>
              </div>
              <div className="absolute top-3 right-3">
                <span
                  className="font-mono-accent uppercase"
                  style={{
                    fontSize: "10px",
                    color: "#C9A84C",
                    backgroundColor: "rgba(201,168,76,0.15)",
                    border: "1px solid #C9A84C",
                    padding: "4px 10px",
                    borderRadius: "2px",
                    letterSpacing: "0.1em",
                  }}
                >
                  {project.category}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p
                  className="font-display"
                  style={{ color: "#F5F0E8", fontSize: "18px" }}
                >
                  {project.title}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/portfolio"
            data-ocid="portfolio.link"
            className="font-body font-medium transition-smooth inline-block"
            style={{
              color: "#C9A84C",
              textDecoration: "none",
              fontSize: "15px",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.textDecoration =
                "underline";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.textDecoration = "none";
            }}
          >
            View Full Portfolio →
          </Link>
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────────────────── */}
      <section
        data-ocid="process.section"
        className="py-24 lg:py-32"
        style={{ backgroundColor: "#111111" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-center mb-20"
          >
            <motion.p
              variants={fadeUpVariants}
              className="font-mono-accent uppercase mb-4"
              style={{
                color: "#C9A84C",
                fontSize: "12px",
                letterSpacing: "0.2em",
              }}
            >
              HOW WE WORK
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="font-display"
              style={{
                fontSize: "clamp(32px, 4vw, 48px)",
                color: "#F5F0E8",
                lineHeight: 1.2,
              }}
            >
              From Vision To Legacy.
              <br />
              Our Process.
            </motion.h2>
          </motion.div>

          {/* Desktop timeline */}
          <div className="hidden lg:block relative">
            <div
              className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
              style={{
                width: "1px",
                borderLeft: "2px dashed rgba(201,168,76,0.3)",
              }}
            />
            <div className="space-y-16">
              {processSteps.map((step, i) => {
                const isOdd = i % 2 === 0;
                return (
                  <motion.div
                    key={step.n}
                    variants={isOdd ? fadeRightVariants : fadeLeftVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                    data-ocid={`process.item.${i + 1}`}
                    className="grid grid-cols-2 gap-8 items-center"
                  >
                    {isOdd ? (
                      <>
                        <div />
                        <div className="flex items-start gap-6">
                          <div
                            className="flex-shrink-0 flex items-center justify-center font-display"
                            style={{
                              width: 48,
                              height: 48,
                              borderRadius: "50%",
                              border: "2px solid #C9A84C",
                              color: "#C9A84C",
                              fontSize: "20px",
                              marginLeft: "-24px",
                            }}
                          >
                            {step.n}
                          </div>
                          <div>
                            <h3
                              className="font-display mb-2"
                              style={{ fontSize: "22px", color: "#F5F0E8" }}
                            >
                              {step.title}
                            </h3>
                            <p
                              className="font-body"
                              style={{
                                color: "#8A8A8A",
                                fontSize: "14px",
                                lineHeight: 1.7,
                              }}
                            >
                              {step.body}
                            </p>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-start gap-6 justify-end">
                          <div>
                            <h3
                              className="font-display mb-2 text-right"
                              style={{ fontSize: "22px", color: "#F5F0E8" }}
                            >
                              {step.title}
                            </h3>
                            <p
                              className="font-body text-right"
                              style={{
                                color: "#8A8A8A",
                                fontSize: "14px",
                                lineHeight: 1.7,
                              }}
                            >
                              {step.body}
                            </p>
                          </div>
                          <div
                            className="flex-shrink-0 flex items-center justify-center font-display"
                            style={{
                              width: 48,
                              height: 48,
                              borderRadius: "50%",
                              border: "2px solid #C9A84C",
                              color: "#C9A84C",
                              fontSize: "20px",
                              marginRight: "-24px",
                            }}
                          >
                            {step.n}
                          </div>
                        </div>
                        <div />
                      </>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Mobile timeline */}
          <div className="lg:hidden space-y-10">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.n}
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                data-ocid={`process.mobile.item.${i + 1}`}
                className="flex gap-5"
              >
                <div className="flex flex-col items-center">
                  <div
                    className="flex-shrink-0 flex items-center justify-center font-display"
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      border: "2px solid #C9A84C",
                      color: "#C9A84C",
                      fontSize: "18px",
                    }}
                  >
                    {step.n}
                  </div>
                  {i < processSteps.length - 1 && (
                    <div
                      className="flex-1 mt-2"
                      style={{
                        width: "1px",
                        borderLeft: "2px dashed rgba(201,168,76,0.3)",
                        minHeight: "40px",
                      }}
                    />
                  )}
                </div>
                <div className="pb-4">
                  <h3
                    className="font-display mb-2"
                    style={{ fontSize: "20px", color: "#F5F0E8" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="font-body"
                    style={{
                      color: "#8A8A8A",
                      fontSize: "14px",
                      lineHeight: 1.7,
                    }}
                  >
                    {step.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS MARQUEE ─────────────────────────── */}
      <section
        data-ocid="testimonials.section"
        className="py-24 lg:py-32 overflow-hidden"
        style={{ backgroundColor: "#0A0A0A" }}
      >
        {/* Heading */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-center"
          >
            <motion.p
              variants={fadeUpVariants}
              className="font-mono-accent uppercase mb-4"
              style={{
                color: "#C9A84C",
                fontSize: "12px",
                letterSpacing: "0.2em",
              }}
            >
              WHAT CLIENTS SAY
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="font-display"
              style={{
                fontSize: "clamp(28px, 4vw, 42px)",
                color: "#F5F0E8",
                lineHeight: 1.2,
              }}
            >
              What Our Clients Say
            </motion.h2>
            {/* Gold underline */}
            <motion.div
              variants={fadeUpVariants}
              className="mx-auto mt-4"
              style={{ width: "60px", height: "2px", background: "#C9A84C" }}
            />
          </motion.div>
        </div>

        {/* Row 1 — scrolls left */}
        <div
          className="relative mb-4 marquee-row"
          onMouseEnter={(e) => {
            (
              e.currentTarget.querySelector(
                ".marquee-track-left",
              ) as HTMLElement
            )?.style.setProperty("animation-play-state", "paused");
          }}
          onMouseLeave={(e) => {
            (
              e.currentTarget.querySelector(
                ".marquee-track-left",
              ) as HTMLElement
            )?.style.setProperty("animation-play-state", "running");
          }}
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          }}
        >
          <div
            className="marquee-track-left flex gap-4"
            style={{
              width: "max-content",
              animation: "marquee-left 40s linear infinite",
            }}
          >
            {row1.map((t, i) => (
              <TestimonialCard key={`r1-${t.id}-${i}`} t={t} />
            ))}
          </div>
        </div>

        {/* Row 2 — scrolls right */}
        <div
          className="relative marquee-row"
          onMouseEnter={(e) => {
            (
              e.currentTarget.querySelector(
                ".marquee-track-right",
              ) as HTMLElement
            )?.style.setProperty("animation-play-state", "paused");
          }}
          onMouseLeave={(e) => {
            (
              e.currentTarget.querySelector(
                ".marquee-track-right",
              ) as HTMLElement
            )?.style.setProperty("animation-play-state", "running");
          }}
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          }}
        >
          <div
            className="marquee-track-right flex gap-4"
            style={{
              width: "max-content",
              animation: "marquee-right 35s linear infinite",
            }}
          >
            {row2.map((t, i) => (
              <TestimonialCard key={`r2-${t.id}-${i}`} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CASE STUDY PREVIEW ───────────────────────────── */}
      <section
        data-ocid="casestudies.section"
        className="py-24 lg:py-32"
        style={{ backgroundColor: "#111111" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mb-14"
          >
            <motion.p
              variants={fadeUpVariants}
              className="font-mono-accent uppercase mb-4"
              style={{
                color: "#C9A84C",
                fontSize: "12px",
                letterSpacing: "0.2em",
              }}
            >
              DEEP DIVES
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="font-display"
              style={{
                fontSize: "clamp(32px, 4vw, 48px)",
                color: "#F5F0E8",
                lineHeight: 1.2,
              }}
            >
              Projects That Changed Things.
            </motion.h2>
          </motion.div>

          {/* Case study cards */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {caseStudies.slice(0, 2).map((cs, i) => (
              <motion.div
                key={cs.id}
                variants={scaleInVariants}
                data-ocid={`casestudies.item.${i + 1}`}
                className="group overflow-hidden transition-smooth"
                style={{
                  backgroundColor: "#181818",
                  border: "1px solid rgba(255,255,255,0.05)",
                  borderRadius: "2px",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(201,168,76,0.4)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(255,255,255,0.05)";
                }}
              >
                <div
                  className="overflow-hidden"
                  style={{ aspectRatio: "16/9" }}
                >
                  <img
                    src={cs.image}
                    alt={cs.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={cinematicStyle}
                  />
                </div>
                <div className="p-6">
                  <p
                    className="font-mono-accent uppercase mb-2"
                    style={{
                      color: "#C9A84C",
                      fontSize: "10px",
                      letterSpacing: "0.15em",
                    }}
                  >
                    {cs.category} · {cs.client}
                  </p>
                  <h3
                    className="font-display mb-1"
                    style={{ fontSize: "22px", color: "#F5F0E8" }}
                  >
                    {cs.title}
                  </h3>
                  <p
                    className="font-body mb-5 line-clamp-2"
                    style={{
                      color: "#8A8A8A",
                      fontSize: "14px",
                      lineHeight: 1.6,
                    }}
                  >
                    {cs.challenge}
                  </p>
                  {/* Mini stats */}
                  <div className="flex gap-6 mb-5">
                    {cs.stats.slice(0, 2).map((s) => (
                      <div key={s.label}>
                        <p
                          className="font-display"
                          style={{ color: "#C9A84C", fontSize: "20px" }}
                        >
                          {s.value}
                        </p>
                        <p
                          className="font-body"
                          style={{ color: "#8A8A8A", fontSize: "11px" }}
                        >
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </div>
                  <Link
                    to={`/case-studies/${cs.slug}`}
                    data-ocid={`casestudies.link.${i + 1}`}
                    className="font-body font-medium transition-smooth inline-flex items-center gap-1"
                    style={{
                      color: "#C9A84C",
                      textDecoration: "none",
                      fontSize: "13px",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.textDecoration =
                        "underline";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.textDecoration =
                        "none";
                    }}
                  >
                    Read Case Study →
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-10">
            <Link
              to="/case-studies"
              data-ocid="casestudies.all_link"
              className="font-body font-medium transition-smooth inline-block"
              style={{
                color: "#C9A84C",
                textDecoration: "none",
                fontSize: "15px",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.textDecoration =
                  "underline";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.textDecoration = "none";
              }}
            >
              View All Case Studies →
            </Link>
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ──────────────────────────────────── */}
      <section
        data-ocid="cta.section"
        className="relative py-32 lg:py-48 text-center overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.85) contrast(1.05) saturate(0.9)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "rgba(10,10,10,0.85)" }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-8"
          >
            <motion.h2
              variants={fadeUpVariants}
              className="font-display"
              style={{
                fontSize: "clamp(40px, 6vw, 64px)",
                color: "#F5F0E8",
                lineHeight: 1.1,
              }}
            >
              Your Story Is
              <br />
              Waiting To Be Told.
            </motion.h2>
            <motion.p
              variants={fadeUpVariants}
              className="font-body mx-auto"
              style={{
                fontSize: "18px",
                color: "rgba(245,240,232,0.7)",
                lineHeight: 1.7,
                maxWidth: "600px",
              }}
            >
              Whether it's a wedding in the Himalayas, a brand film for your
              startup, or a documentary that needs to be made — we want to hear
              from you.
            </motion.p>
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/contact"
                data-ocid="cta.primary_button"
                className="font-body font-medium transition-smooth text-center"
                style={{
                  background: "#C9A84C",
                  color: "#0A0A0A",
                  padding: "18px 36px",
                  borderRadius: "2px",
                  fontSize: "15px",
                  textDecoration: "none",
                  display: "inline-block",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#dbbe6a";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#C9A84C";
                }}
              >
                Book a Free Consultation
              </Link>
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="cta.whatsapp_button"
                className="font-body font-medium transition-smooth text-center"
                style={{
                  background: "transparent",
                  color: "#C9A84C",
                  padding: "18px 36px",
                  borderRadius: "2px",
                  fontSize: "15px",
                  border: "1px solid #C9A84C",
                  textDecoration: "none",
                  display: "inline-block",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#C9A84C";
                  (e.currentTarget as HTMLElement).style.color = "#0A0A0A";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "transparent";
                  (e.currentTarget as HTMLElement).style.color = "#C9A84C";
                }}
              >
                WhatsApp Us
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
