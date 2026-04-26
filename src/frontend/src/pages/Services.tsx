import { Check } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  fadeLeftVariants,
  fadeRightVariants,
  fadeUpVariants,
  staggerContainerVariants,
  viewportOnce,
} from "../lib/animations";
import { cinematicStyle } from "../lib/imageFilter";

interface ServiceItem {
  id: number;
  label: string;
  heading: string;
  description: string[];
  included: string[];
  pricing: string;
  ctaText: string;
  image: string;
  imageAlt: string;
}

const services: ServiceItem[] = [
  {
    id: 1,
    label: "01 / WEDDING FILMS",
    heading: "Cinematic Wedding Films That Last Forever.",
    description: [
      "Your wedding day is the most significant story of your life — and it deserves to be told with the same cinematic depth and emotional honesty that you'd find in a feature film.",
      "At RB Production, we approach every wedding as we would approach any documentary project: with deep listening, careful preparation, and an unwavering commitment to capturing the real, unscripted moments that make your story uniquely yours.",
      "We work with 2 dedicated cinematographers and a drone operator on every wedding, ensuring that no moment — from the bride's morning preparations to the last dance of the night — goes unrecorded. Our post-production team then crafts a film that you'll still be watching and sharing decades from now.",
    ],
    included: [
      "Pre-shoot consultation and creative brief",
      "Full-day coverage (up to 12 hours)",
      "2 dedicated cinematographers",
      "Drone aerial shots of venue and ceremony",
      "Highlight reel (3–5 minutes)",
      "Full-length cinematic film",
      "Professional color grading",
      "Delivered in 4K resolution",
      "3 revision rounds included",
    ],
    pricing: "Starting from ₹75,000",
    ctaText: "Book Your Wedding Film →",
    image:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200&q=80",
    imageAlt: "Cinematic Indian wedding ceremony",
  },
  {
    id: 2,
    label: "02 / CORPORATE FILMS",
    heading: "Brand Films That Build Belief.",
    description: [
      "In today's market, the brands that grow fastest are the ones with the most compelling stories. A well-crafted brand film isn't just a marketing asset — it's the single most powerful tool in your business arsenal.",
      "We have produced brand films for startups raising Series A funding, established enterprises launching new products, and NGOs communicating their impact to donors. In every case, our approach is the same: start with the truth of your organization, find the human story at the center of it, and build a film that makes your audience believe in what you're building.",
      "Our corporate production team handles everything from concept to delivery — so your team can focus on running your business while we focus on making it look exceptional.",
    ],
    included: [
      "Creative brief and scriptwriting support",
      "1–2 dedicated shoot days",
      "Director + full crew",
      "Voice-over arrangement (if needed)",
      "Professional color grade",
      "3 revision rounds",
      "Final cut in all formats (4K, 1080p, web, social)",
      "60-second social media cut included",
    ],
    pricing: "Starting from ₹50,000",
    ctaText: "Start Your Brand Film →",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    imageAlt: "Corporate video production office",
  },
  {
    id: 3,
    label: "03 / EVENT COVERAGE",
    heading: "Live Events, Captured Without Missing a Beat.",
    description: [
      "Events happen once. Our job is to make sure the most important moments are preserved forever — and that the highlights reel makes everyone who wasn't there wish they had been.",
      "From political rallies and sporting events to corporate conferences and cultural festivals, RB Production has covered them all. We deploy multi-camera setups, maintain live monitoring, and assign dedicated crew members to specific areas so that nothing slips through the cracks.",
      "For large-scale events, we can offer same-day highlight edits — so your social media team has content to post before the event even ends.",
    ],
    included: [
      "Pre-event briefing and planning",
      "Multi-camera setup (2–4 cameras)",
      "Live event monitoring",
      "Full event recording",
      "Same-day highlight reel (optional add-on)",
      "Final edited film delivered within 5 business days",
      "Raw footage included",
    ],
    pricing: "Starting from ₹25,000",
    ctaText: "Plan Your Event Coverage →",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
    imageAlt: "Event stage lights crowd concert",
  },
  {
    id: 4,
    label: "04 / DOCUMENTARIES",
    heading: "Stories That The World Needs To See.",
    description: [
      "Documentaries are the work we are most proud of — because they are where our craft intersects with history. We have produced documentaries for government bodies, NGOs, cultural preservation organizations, and independent commissioners — work that has been broadcast on national television, screened at film festivals, and preserved in cultural archives.",
      "Our documentary approach begins with research and ends with respect — for the subject, the viewer, and the truth. We embed ourselves in communities, earn the trust of our subjects, and return from production with footage that has genuine emotional weight.",
      "We handle everything from pre-production research to broadcast-ready master delivery.",
    ],
    included: [
      "Research and pre-production",
      "Location scouting",
      "Multi-day shoot (duration as required)",
      "Interview setup and facilitation",
      "Archival research support (if needed)",
      "Professional narration (if required)",
      "Color grade and sound design",
      "Broadcast-ready master + festival cut",
    ],
    pricing: "Starting from ₹1,50,000",
    ctaText: "Commission a Documentary →",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    imageAlt: "Documentary filmmaker village rural India mountains",
  },
  {
    id: 5,
    label: "05 / PHOTOGRAPHY",
    heading: "Every Product. Every Space. Every Frame.",
    description: [
      "Great photography is the foundation of great marketing — and great marketing begins with images that stop people mid-scroll. Our commercial photography team shoots products, real estate, food, fashion, and editorial photography for both print and digital distribution.",
      "We work with the same cinematic discipline in our still photography as we do in our video work: careful lighting, deliberate composition, and post-production that delivers consistent, brand-ready images.",
      "Whether you need 20 product shots for your e-commerce store or 200 images from a day-long real estate shoot, we deliver edited, retouched, and print-ready files — on time and exactly as briefed.",
    ],
    included: [
      "Creative concept and prop arrangement",
      "Studio or location shoot",
      "100+ edited images per full-day shoot",
      "Professional retouching",
      "Print-ready and digital-ready formats",
      "Licensing for commercial use",
    ],
    pricing: "Starting from ₹15,000",
    ctaText: "Book a Photography Session →",
    image:
      "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=1200&q=80",
    imageAlt: "Professional product photography studio lighting",
  },
  {
    id: 6,
    label: "06 / MUSIC VIDEOS",
    heading: "Your Sound. Our Vision. One Unforgettable Frame.",
    description: [
      "Music videos are where cinematic discipline meets pure creative freedom — and they are where we have the most fun. We have produced music videos for independent artists, regional pop stars, and label-backed releases — and we approach every project with the same rigour we'd bring to a feature film.",
      "Our music video production process begins with the concept: we sit with the artist, understand the song, the feeling, the story they want to tell — and we build a visual world around it. From storyboard to final color grade, every frame is intentional.",
      "We deliver YouTube-ready, Reel-ready, and broadcast-ready exports — so your video is ready to publish the moment it leaves our studio.",
    ],
    included: [
      "Concept development and creative brief",
      "Storyboard and pre-visualization",
      "Location scouting",
      "Full shoot day with dedicated crew",
      "Choreography support (if needed)",
      "Professional color grade",
      "VFX and motion title graphics",
      "YouTube, Reels, and broadcast-ready exports",
    ],
    pricing: "Starting from ₹35,000",
    ctaText: "Produce Your Music Video →",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80",
    imageAlt: "Music video shoot outdoor singer",
  },
];

function ServiceSection({
  service,
  index,
}: { service: ServiceItem; index: number }) {
  const isEven = index % 2 !== 0; // 0-indexed: odd index = even service number = reversed
  const imageVariant = isEven ? fadeRightVariants : fadeLeftVariants;
  const textVariant = isEven ? fadeLeftVariants : fadeRightVariants;

  return (
    <section
      data-ocid={`service.section.${service.id}`}
      style={{ backgroundColor: index % 2 === 0 ? "#0A0A0A" : "#111111" }}
      className="py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div
          className={`flex flex-col lg:flex-row gap-12 lg:gap-20 items-center ${
            isEven ? "lg:flex-row-reverse" : ""
          }`}
        >
          {/* Image */}
          <motion.div
            className="w-full lg:w-1/2 flex-shrink-0"
            variants={imageVariant}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <div
              className="relative overflow-hidden"
              style={{ borderRadius: "2px" }}
            >
              <img
                src={service.image}
                alt={service.imageAlt}
                className="w-full aspect-[4/3] object-cover"
                style={cinematicStyle}
                loading="lazy"
              />
              {/* Gold frame offset effect */}
              <div
                className="absolute pointer-events-none"
                style={{
                  top: "12px",
                  left: isEven ? "auto" : "-8px",
                  right: isEven ? "-8px" : "auto",
                  bottom: "-8px",
                  border: "2px solid #C9A84C",
                  opacity: 0.45,
                  borderRadius: "2px",
                  zIndex: -1,
                }}
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="w-full lg:w-1/2"
            variants={textVariant}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {/* Label */}
            <p
              className="text-xs font-mono uppercase mb-4 tracking-widest"
              style={{ color: "#C9A84C", letterSpacing: "0.2em" }}
            >
              {service.label}
            </p>

            {/* Heading */}
            <h2
              className="font-display text-3xl lg:text-4xl xl:text-5xl leading-tight mb-6"
              style={{ color: "#F5F0E8" }}
            >
              {service.heading}
            </h2>

            {/* Description */}
            <div className="space-y-4 mb-8">
              {service.description.map((para) => (
                <p
                  key={para.slice(0, 40)}
                  className="text-base leading-relaxed"
                  style={{ color: "#8A8A8A", lineHeight: "1.8" }}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Included */}
            <div className="mb-8">
              <p
                className="text-xs font-mono uppercase mb-4 tracking-widest"
                style={{ color: "#C9A84C", letterSpacing: "0.15em" }}
              >
                What's Included
              </p>
              <motion.ul
                className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                variants={staggerContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                {service.included.map((item) => (
                  <motion.li
                    key={item}
                    className="flex items-start gap-2"
                    variants={fadeUpVariants}
                  >
                    <Check
                      size={16}
                      className="flex-shrink-0 mt-0.5"
                      style={{ color: "#C9A84C" }}
                      aria-hidden="true"
                    />
                    <span
                      className="text-sm leading-relaxed"
                      style={{ color: "#F5F0E8", opacity: 0.85 }}
                    >
                      {item}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            {/* Pricing + CTA */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 flex-wrap">
              <span className="font-mono text-sm" style={{ color: "#C9A84C" }}>
                {service.pricing}
              </span>
              <Link
                to="/contact"
                data-ocid={`service.cta_button.${service.id}`}
                className="inline-block px-6 py-3 text-sm font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: "#C9A84C",
                  color: "#0A0A0A",
                  letterSpacing: "0.1em",
                  fontWeight: 600,
                }}
              >
                {service.ctaText}
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <div style={{ backgroundColor: "#0A0A0A", color: "#F5F0E8" }}>
      {/* Page Header */}
      <section
        data-ocid="services.header"
        className="py-24 text-center"
        style={{ backgroundColor: "#111111" }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={fadeUpVariants}
              className="text-xs font-mono uppercase mb-5 tracking-widest"
              style={{ color: "#C9A84C", letterSpacing: "0.2em" }}
            >
              Services
            </motion.p>
            <motion.h1
              variants={fadeUpVariants}
              className="font-display mb-6 leading-tight"
              style={{
                color: "#F5F0E8",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
              }}
            >
              Every Frame. Every Format.
              <br />
              Every Story Worth Telling.
            </motion.h1>
            <motion.p
              variants={fadeUpVariants}
              className="text-lg max-w-2xl mx-auto leading-relaxed"
              style={{ color: "#8A8A8A", lineHeight: "1.8" }}
            >
              From intimate weddings to large-scale documentary productions — we
              have the team, the gear, and the vision to bring your project to
              life.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Gold divider */}
      <div
        style={{ height: "1px", backgroundColor: "#C9A84C", opacity: 0.2 }}
      />

      {/* Services */}
      {services.map((service, index) => (
        <ServiceSection key={service.id} service={service} index={index} />
      ))}

      {/* Gold divider */}
      <div
        style={{ height: "1px", backgroundColor: "#C9A84C", opacity: 0.15 }}
      />

      {/* Final CTA */}
      <section
        data-ocid="services.final_cta"
        className="py-24 text-center"
        style={{ backgroundColor: "#0A0A0A" }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.p
              variants={fadeUpVariants}
              className="text-xs font-mono uppercase mb-5 tracking-widest"
              style={{ color: "#C9A84C", letterSpacing: "0.2em" }}
            >
              Not Sure Where To Start?
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="font-display text-4xl lg:text-5xl mb-6 leading-tight"
              style={{ color: "#F5F0E8" }}
            >
              Not Sure Which Service
              <br />
              Fits Your Project?
            </motion.h2>
            <motion.p
              variants={fadeUpVariants}
              className="text-lg mb-10 leading-relaxed"
              style={{ color: "#8A8A8A", lineHeight: "1.8" }}
            >
              Let's have a 20-minute discovery call. We'll listen to what you
              need and recommend exactly the right approach — no pressure, no
              templates.
            </motion.p>
            <motion.div variants={fadeUpVariants}>
              <Link
                to="/contact"
                data-ocid="services.discovery_call_button"
                className="inline-block px-8 py-4 text-sm font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{
                  backgroundColor: "#C9A84C",
                  color: "#0A0A0A",
                  letterSpacing: "0.12em",
                  fontWeight: 600,
                }}
              >
                Book a Free Discovery Call →
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
