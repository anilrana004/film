import { ArrowLeft, Calendar, Clock, Share2, User } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { blogPosts } from "../data/blogData";
import type { BlogPost as BlogPostType, BlogSection } from "../data/blogData";

/* ─── Content section renderers ─── */
function IntroSection({ text }: { text: string }) {
  return (
    <p
      className="font-body text-lg leading-loose mb-8"
      style={{ color: "#D4D4D4", fontSize: "1.125rem" }}
    >
      {text}
    </p>
  );
}

function HeadingSection({ heading, id }: { heading: string; id: string }) {
  return (
    <h2
      id={id}
      className="font-display text-2xl md:text-3xl font-semibold mt-12 mb-5 pl-5"
      style={{ color: "#F5F0E8", borderLeft: "4px solid #C9A84C" }}
    >
      {heading}
    </h2>
  );
}

function ParagraphSection({ text }: { text: string }) {
  return (
    <p
      className="font-body text-base leading-loose mb-6"
      style={{ color: "#AAAAAA", lineHeight: 1.85 }}
    >
      {text}
    </p>
  );
}

function ListSection({
  heading,
  items,
}: { heading?: string; items: string[] }) {
  return (
    <div className="mb-8">
      {heading && (
        <p
          className="font-mono-accent text-xs uppercase-spaced mb-4"
          style={{ color: "#C9A84C" }}
        >
          {heading}
        </p>
      )}
      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={item.slice(0, 40)}
            className="flex items-start gap-3 font-body text-sm leading-relaxed"
            style={{ color: "#AAAAAA" }}
          >
            <span
              className="mt-1 shrink-0 font-bold"
              style={{ color: "#C9A84C" }}
            >
              ›
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StatCardSection({
  stats,
}: { stats: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-10">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col items-center justify-center text-center p-6"
          style={{
            backgroundColor: "#181818",
            border: "1px solid rgba(201,168,76,0.2)",
          }}
        >
          <span
            className="font-display text-4xl font-bold mb-2"
            style={{ color: "#C9A84C" }}
          >
            {stat.value}
          </span>
          <span
            className="font-body text-xs leading-snug"
            style={{ color: "#8A8A8A" }}
          >
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function QuoteSection({ text }: { text: string }) {
  return (
    <blockquote
      className="relative my-10 px-10 py-8 text-center"
      style={{
        borderLeft: "4px solid #C9A84C",
        backgroundColor: "rgba(201,168,76,0.04)",
      }}
    >
      <span
        className="absolute top-4 left-6 font-display text-5xl leading-none select-none"
        style={{ color: "#C9A84C", opacity: 0.5 }}
        aria-hidden="true"
      >
        "
      </span>
      <p
        className="font-display text-xl md:text-2xl italic leading-relaxed"
        style={{ color: "#F5F0E8" }}
      >
        {text}
      </p>
      <span
        className="absolute bottom-4 right-6 font-display text-5xl leading-none select-none"
        style={{ color: "#C9A84C", opacity: 0.5 }}
        aria-hidden="true"
      >
        "
      </span>
    </blockquote>
  );
}

function renderSection(section: BlogSection, idx: number) {
  const headingId = section.heading
    ? section.heading
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "")
    : `section-${idx}`;
  switch (section.type) {
    case "intro":
      return section.text ? (
        <IntroSection key={idx} text={section.text} />
      ) : null;
    case "heading":
      return section.heading ? (
        <HeadingSection key={idx} heading={section.heading} id={headingId} />
      ) : null;
    case "paragraph":
      return section.text ? (
        <ParagraphSection key={idx} text={section.text} />
      ) : null;
    case "list":
      return section.items ? (
        <ListSection
          key={idx}
          heading={section.heading}
          items={section.items}
        />
      ) : null;
    case "stat-card":
      return section.stats ? (
        <StatCardSection key={idx} stats={section.stats} />
      ) : null;
    case "quote":
      return section.text ? (
        <QuoteSection key={idx} text={section.text} />
      ) : null;
    default:
      return null;
  }
}

/* ─── TOC ─── */
function TableOfContents({ post }: { post: BlogPostType }) {
  const headings = post.content.filter(
    (s) => s.type === "heading" && s.heading,
  );
  const [activeId, setActiveId] = useState("");

  // biome-ignore lint/correctness/useExhaustiveDependencies: headings is stable
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    for (const s of headings) {
      if (s.heading) {
        const id = s.heading
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "");
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    }
    return () => observer.disconnect();
  }, []);

  if (headings.length === 0) return null;

  return (
    <nav aria-label="Table of contents">
      <p
        className="font-mono-accent text-xs uppercase-spaced mb-4"
        style={{ color: "#C9A84C" }}
      >
        In This Article
      </p>
      <ul className="space-y-2">
        {headings.map((s) => {
          if (!s.heading) return null;
          const id = s.heading
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^a-z0-9-]/g, "");
          const isActive = activeId === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                data-ocid={`blogpost.toc.${id}`}
                className="font-body text-sm leading-snug transition-smooth block py-1 pl-3"
                style={{
                  color: isActive ? "#C9A84C" : "#8A8A8A",
                  borderLeft: `2px solid ${isActive ? "#C9A84C" : "rgba(201,168,76,0.15)"}`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#C9A84C";
                }}
                onMouseLeave={(e) => {
                  if (!isActive)
                    (e.currentTarget as HTMLElement).style.color = "#8A8A8A";
                }}
              >
                {s.heading}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ─── Share Buttons ─── */
function ShareButtons({ post }: { post: BlogPostType }) {
  const url = encodeURIComponent(
    typeof window !== "undefined" ? window.location.href : "",
  );
  const text = encodeURIComponent(post.title);
  return (
    <div>
      <p
        className="font-mono-accent text-xs uppercase-spaced mb-4 mt-8"
        style={{ color: "#C9A84C" }}
      >
        Share This Article
      </p>
      <div className="flex flex-col gap-2">
        {[
          {
            label: "LinkedIn",
            href: `https://linkedin.com/shareArticle?mini=true&url=${url}&title=${text}`,
            color: "#0077B5",
          },
          {
            label: "Twitter / X",
            href: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
            color: "#1DA1F2",
          },
          {
            label: "WhatsApp",
            href: `https://wa.me/?text=${text}%20${url}`,
            color: "#25D366",
          },
        ].map(({ label, href, color }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid={`blogpost.share.${label.toLowerCase().replace(/[\s/]+/g, "_")}`}
            className="flex items-center gap-3 px-4 py-3 font-body text-sm transition-smooth"
            style={{
              backgroundColor: "#181818",
              border: "1px solid rgba(201,168,76,0.15)",
              color: "#F5F0E8",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = color;
              (e.currentTarget as HTMLElement).style.color = color;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor =
                "rgba(201,168,76,0.15)";
              (e.currentTarget as HTMLElement).style.color = "#F5F0E8";
            }}
          >
            <Share2 size={14} />
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}

/* ─── Related Posts ─── */
function RelatedPosts({ current }: { current: BlogPostType }) {
  const related = blogPosts
    .filter((p) => p.id !== current.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  return (
    <section
      className="mt-20 pt-12"
      style={{ borderTop: "1px solid rgba(201,168,76,0.15)" }}
    >
      <h3
        className="font-display text-2xl font-semibold mb-8"
        style={{ color: "#F5F0E8" }}
      >
        Related Articles
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {related.map((post, i) => (
          <Link
            key={post.id}
            to={`/blog/${post.slug}`}
            data-ocid={`blogpost.related.${i + 1}`}
            className="group block"
            style={{
              backgroundColor: "#111111",
              border: "1px solid rgba(201,168,76,0.1)",
            }}
          >
            <div className="overflow-hidden" style={{ aspectRatio: "16/9" }}>
              <img
                src={post.coverImage}
                alt={post.title}
                loading="lazy"
                className="w-full h-full object-cover cinematic-filter transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <span
                className="font-mono-accent text-xs uppercase-spaced"
                style={{ color: "#C9A84C" }}
              >
                {post.category}
              </span>
              <h4
                className="font-display text-base font-semibold mt-2 line-clamp-2 transition-smooth group-hover:text-gold"
                style={{ color: "#F5F0E8" }}
              >
                {post.title}
              </h4>
              <p
                className="font-body text-xs mt-2"
                style={{ color: "#8A8A8A" }}
              >
                {post.readTime} read · {post.date}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ─── Main Page ─── */
export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const post = blogPosts.find((p) => p.slug === slug);
  const scrollRef = useRef<HTMLDivElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional scroll-to-top on slug change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center"
        style={{ backgroundColor: "#0A0A0A" }}
      >
        <p className="font-display text-2xl mb-6" style={{ color: "#F5F0E8" }}>
          Article not found.
        </p>
        <button
          type="button"
          onClick={() => navigate("/blog")}
          className="font-mono-accent text-xs uppercase-spaced px-6 py-3 border transition-smooth"
          style={{ borderColor: "#C9A84C", color: "#C9A84C" }}
          data-ocid="blogpost.not_found_back_button"
        >
          Back to Blog
        </button>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "#0A0A0A", minHeight: "100vh" }}>
      {/* Hero */}
      <div
        className="relative flex items-end"
        style={{ height: "50vh", minHeight: 300 }}
      >
        <img
          src={post.coverImage}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover cinematic-filter"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(10,10,10,0.97) 0%, rgba(10,10,10,0.5) 50%, rgba(10,10,10,0.2) 100%)",
          }}
        />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pb-12 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="inline-block font-mono-accent text-xs uppercase-spaced px-3 py-1 mb-4"
              style={{ backgroundColor: "#C9A84C", color: "#0A0A0A" }}
            >
              {post.category}
            </span>
            <h1
              className="font-display text-3xl md:text-5xl font-bold leading-tight max-w-3xl"
              style={{ color: "#F5F0E8" }}
            >
              {post.title}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Meta bar */}
      <div
        style={{
          backgroundColor: "#111111",
          borderBottom: "1px solid rgba(201,168,76,0.1)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <User size={14} style={{ color: "#C9A84C" }} />
            <span className="font-body text-sm" style={{ color: "#8A8A8A" }}>
              {post.author}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={14} style={{ color: "#C9A84C" }} />
            <span className="font-body text-sm" style={{ color: "#8A8A8A" }}>
              {post.date}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={14} style={{ color: "#C9A84C" }} />
            <span className="font-body text-sm" style={{ color: "#8A8A8A" }}>
              {post.readTime} read
            </span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex gap-16 items-start">
          {/* Main Content */}
          <motion.main
            ref={scrollRef}
            className="flex-1 min-w-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            data-ocid="blogpost.content"
          >
            {/* Gold rule */}
            <div
              className="mb-8"
              style={{
                height: 2,
                background: "linear-gradient(to right, #C9A84C, transparent)",
              }}
            />

            {post.content.map((section, idx) => renderSection(section, idx))}

            {/* Related posts */}
            <RelatedPosts current={post} />
          </motion.main>

          {/* Sticky Sidebar */}
          <aside
            className="hidden lg:flex flex-col gap-0 shrink-0"
            style={{
              width: 280,
              position: "sticky",
              top: 100,
              alignSelf: "flex-start",
            }}
            data-ocid="blogpost.sidebar"
          >
            <Link
              to="/blog"
              data-ocid="blogpost.back_to_blog_link"
              className="inline-flex items-center gap-2 font-mono-accent text-xs uppercase-spaced mb-8 transition-smooth"
              style={{ color: "#8A8A8A" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "#C9A84C";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = "#8A8A8A";
              }}
            >
              <ArrowLeft size={14} /> Back to Blog
            </Link>

            <div
              className="p-6"
              style={{
                backgroundColor: "#111111",
                border: "1px solid rgba(201,168,76,0.12)",
              }}
            >
              <TableOfContents post={post} />
              <ShareButtons post={post} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
