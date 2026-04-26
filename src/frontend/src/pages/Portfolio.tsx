import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Helmet } from "react-helmet-async";

type FilterKey =
  | "ALL"
  | "WEDDINGS"
  | "CORPORATE"
  | "EVENTS"
  | "DOCUMENTARIES"
  | "MUSIC";

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  year: number;
  image: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "The Rawat Wedding — Mussoorie",
    category: "Wedding",
    year: 2024,
    image:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&q=80",
  },
  {
    id: 2,
    title: "ShivalikTech Product Launch",
    category: "Corporate",
    year: 2024,
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
  },
  {
    id: 3,
    title: "Char Dham Cultural Documentary",
    category: "Documentary",
    year: 2023,
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
  },
  {
    id: 4,
    title: "ITBP Foundation Day",
    category: "Event",
    year: 2023,
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
  },
  {
    id: 5,
    title: "Arjun Rawat Music Video",
    category: "Music",
    year: 2023,
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80",
  },
  {
    id: 6,
    title: "Pahadi Seb Orchards Brand Film",
    category: "Corporate",
    year: 2023,
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
  },
  {
    id: 7,
    title: "The Clement Hotel Promo",
    category: "Corporate",
    year: 2022,
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
  },
  {
    id: 8,
    title: "Negi-Bisht Wedding — Dehradun",
    category: "Wedding",
    year: 2022,
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80",
  },
  {
    id: 9,
    title: "Uttarakhand Tourism Short Film",
    category: "Documentary",
    year: 2022,
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80",
  },
  {
    id: 10,
    title: "Lohri Night Concert Coverage",
    category: "Event",
    year: 2022,
    image:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&q=80",
  },
  {
    id: 11,
    title: "Real Estate Walkthrough — Dehradun Villas",
    category: "Corporate",
    year: 2021,
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
  },
  {
    id: 12,
    title: "Uttarkashi Heritage Project",
    category: "Documentary",
    year: 2021,
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&q=80",
  },
  {
    id: 13,
    title: "Corporate Retreat Coverage",
    category: "Event",
    year: 2021,
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
  },
  {
    id: 14,
    title: "Himalayan Trekking Brand Film",
    category: "Corporate",
    year: 2020,
    image:
      "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=600&q=80",
  },
  {
    id: 15,
    title: "Pre-Wedding: Valley of Flowers",
    category: "Wedding",
    year: 2020,
    image:
      "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=600&q=80",
  },
];

const FILTERS: FilterKey[] = [
  "ALL",
  "WEDDINGS",
  "CORPORATE",
  "EVENTS",
  "DOCUMENTARIES",
  "MUSIC",
];

function matchesFilter(item: PortfolioItem, filter: FilterKey): boolean {
  if (filter === "ALL") return true;
  const filterMap: Record<FilterKey, string> = {
    ALL: "",
    WEDDINGS: "wedding",
    CORPORATE: "corporate",
    EVENTS: "event",
    DOCUMENTARIES: "documentary",
    MUSIC: "music",
  };
  return item.category.toLowerCase() === filterMap[filter];
}

function PortfolioCard({
  item,
  index,
}: { item: PortfolioItem; index: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16, scale: 0.97 }}
      transition={{
        duration: 0.45,
        delay: index * 0.05,
        ease: [0.4, 0, 0.2, 1],
      }}
      data-ocid={`portfolio.item.${index + 1}`}
      className="relative overflow-hidden mb-4 group cursor-pointer break-inside-avoid"
      style={{ borderRadius: "2px" }}
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          style={{
            filter: "brightness(0.85) contrast(1.05) saturate(0.9)",
            display: "block",
          }}
        />

        {/* Gradient overlay — always present */}
        <div
          className="absolute inset-0 transition-opacity duration-400"
          style={{
            background:
              "linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.2) 50%, transparent 100%)",
          }}
        />

        {/* Hover darkening overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
          style={{ background: "rgba(10,10,10,0.35)" }}
        />

        {/* "View More" centered hover label */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <span
            className="font-display italic text-lg tracking-wide"
            style={{ color: "#C9A84C" }}
          >
            View More
          </span>
        </div>

        {/* Bottom content overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          {/* Category pill */}
          <span
            className="font-mono-accent text-[10px] uppercase tracking-widest px-2 py-1 inline-block"
            style={{
              background: "rgba(201,168,76,0.12)",
              border: "1px solid #C9A84C",
              color: "#C9A84C",
              borderRadius: "2px",
            }}
          >
            {item.category}
          </span>

          {/* Title */}
          <h3
            className="font-display text-[17px] mt-2 leading-snug text-balance"
            style={{ color: "#F5F0E8" }}
          >
            {item.title}
          </h3>

          {/* Year */}
          <p
            className="font-mono-accent text-xs mt-1"
            style={{ color: "#8A8A8A" }}
          >
            {item.year}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("ALL");

  const filtered = portfolioItems.filter((item) =>
    matchesFilter(item, activeFilter),
  );

  return (
    <>
      <Helmet>
        <title>Portfolio | RB Production — Cinematic Films & Photography</title>
        <meta
          name="description"
          content="Browse 200+ cinematic projects by RB Production — wedding films, corporate brand films, documentaries, event coverage, and music videos across India."
        />
      </Helmet>

      <div style={{ backgroundColor: "#0A0A0A", minHeight: "100vh" }}>
        {/* Page Header */}
        <section
          className="py-24 text-center"
          style={{ backgroundColor: "#111111" }}
          data-ocid="portfolio.page"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            <p
              className="font-mono-accent uppercase text-xs tracking-[0.2em] mb-4"
              style={{ color: "#C9A84C" }}
            >
              PORTFOLIO
            </p>
            <h1
              className="font-display font-bold leading-tight mb-5"
              style={{
                fontSize: "clamp(36px, 5vw, 56px)",
                color: "#F5F0E8",
              }}
            >
              200+ Stories.
              <br />
              Zero Compromises.
            </h1>
            <p
              className="font-body text-[18px] max-w-xl mx-auto px-6"
              style={{ color: "#8A8A8A", lineHeight: 1.7 }}
            >
              A curated selection of our work across weddings, corporate films,
              documentaries, events, and music production.
            </p>
          </motion.div>
        </section>

        {/* Filter Bar */}
        <section
          className="sticky top-[64px] z-30 py-5 px-4"
          style={{
            backgroundColor: "rgba(10,10,10,0.92)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(201,168,76,0.1)",
          }}
        >
          <motion.div
            className="flex flex-wrap gap-2 justify-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            data-ocid="portfolio.filter.tab"
          >
            {FILTERS.map((f) => {
              const isActive = activeFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActiveFilter(f)}
                  data-ocid={`portfolio.filter.${f.toLowerCase()}`}
                  className="font-mono-accent text-[11px] uppercase tracking-widest px-5 py-2 transition-all duration-200 cursor-pointer"
                  style={{
                    background: isActive ? "#C9A84C" : "transparent",
                    color: isActive ? "#0A0A0A" : "#8A8A8A",
                    border: isActive
                      ? "1px solid #C9A84C"
                      : "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "2px",
                    fontWeight: isActive ? 700 : 400,
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        "#C9A84C";
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#C9A84C";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        "rgba(255,255,255,0.15)";
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#8A8A8A";
                    }
                  }}
                >
                  {f}
                </button>
              );
            })}
          </motion.div>
        </section>

        {/* Portfolio Grid */}
        <section
          className="px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto"
          style={{ backgroundColor: "#0A0A0A" }}
        >
          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-24"
                data-ocid="portfolio.empty_state"
              >
                <p
                  className="font-mono-accent uppercase text-xs tracking-widest"
                  style={{ color: "#8A8A8A" }}
                >
                  No projects found in this category
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="columns-1 sm:columns-2 lg:columns-3 gap-4"
                data-ocid="portfolio.list"
              >
                {filtered.map((item, i) => (
                  <PortfolioCard key={item.id} item={item} index={i} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Item count footer */}
          <motion.div
            className="text-center mt-12 pb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p
              className="font-mono-accent text-[11px] uppercase tracking-[0.2em]"
              style={{ color: "#8A8A8A" }}
            >
              Showing {filtered.length} of {portfolioItems.length} projects
            </p>
            <div
              className="w-16 h-px mx-auto mt-4"
              style={{ background: "rgba(201,168,76,0.3)" }}
            />
          </motion.div>
        </section>
      </div>
    </>
  );
}
