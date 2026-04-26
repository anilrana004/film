import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { blogPosts } from "../data/blogData";
import type { BlogPost } from "../data/blogData";

type Category =
  | "All"
  | "Production Guide"
  | "Technical"
  | "Marketing Insights"
  | "Legal & Technical"
  | "Client Guide";

const categories: Category[] = [
  "All",
  "Production Guide",
  "Technical",
  "Marketing Insights",
  "Legal & Technical",
  "Client Guide",
];

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <motion.article
      data-ocid={`blog.card.${index + 1}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      className="group flex flex-col"
      style={{
        backgroundColor: "#111111",
        border: "1px solid rgba(201,168,76,0.1)",
      }}
    >
      <Link to={`/blog/${post.slug}`} className="block overflow-hidden">
        <div
          className="relative overflow-hidden"
          style={{ aspectRatio: "16/9" }}
        >
          <img
            src={post.coverImage}
            alt={post.title}
            loading="lazy"
            className="w-full h-full object-cover cinematic-filter transition-transform duration-700 group-hover:scale-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(17,17,17,0.7) 0%, transparent 60%)",
            }}
          />
          {/* Category badge */}
          <span
            className="absolute top-4 left-4 font-mono-accent text-xs uppercase-spaced px-3 py-1"
            style={{ backgroundColor: "#C9A84C", color: "#0A0A0A" }}
          >
            {post.category}
          </span>
        </div>
      </Link>

      <div className="flex flex-col flex-1 p-6">
        <Link to={`/blog/${post.slug}`} className="block mb-3">
          <h2
            className="font-display text-xl font-semibold leading-snug line-clamp-2 transition-smooth group-hover:text-gold"
            style={{ color: "#F5F0E8" }}
          >
            {post.title}
          </h2>
        </Link>
        <p
          className="font-body text-sm leading-relaxed mb-4 line-clamp-2"
          style={{ color: "#8A8A8A" }}
        >
          {post.excerpt}
        </p>
        <div
          className="mt-auto flex items-center justify-between pt-4"
          style={{ borderTop: "1px solid rgba(201,168,76,0.1)" }}
        >
          <div className="flex items-center gap-3">
            <span
              className="font-mono-accent text-xs uppercase-spaced"
              style={{ color: "#C9A84C" }}
            >
              {post.readTime} read
            </span>
            <span style={{ color: "#8A8A8A", opacity: 0.4 }}>·</span>
            <span className="font-body text-xs" style={{ color: "#8A8A8A" }}>
              {post.date}
            </span>
          </div>
          <span className="font-body text-xs" style={{ color: "#8A8A8A" }}>
            {post.author}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered =
    activeCategory === "All"
      ? blogPosts
      : blogPosts.filter((p) => p.category === activeCategory);

  return (
    <div style={{ backgroundColor: "#0A0A0A", minHeight: "100vh" }}>
      {/* Hero */}
      <section
        className="relative flex items-center justify-center"
        style={{
          minHeight: "40vh",
          background: "linear-gradient(180deg, #111111 0%, #0A0A0A 100%)",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1585152968223-2c2b8b4da2e9?auto=format&fit=crop&w=1600&q=60')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.08,
          }}
        />
        <div className="relative z-10 text-center px-6 pt-24 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p
              className="font-mono-accent text-xs uppercase-spaced mb-4"
              style={{ color: "#C9A84C" }}
            >
              RB Production — Editorial
            </p>
            <h1
              className="font-display text-5xl md:text-7xl font-bold leading-tight mb-4"
              style={{ color: "#F5F0E8" }}
            >
              Insights &amp; Industry
              <br />
              <span style={{ color: "#C9A84C" }}>Knowledge</span>
            </h1>
            {/* Gold underline */}
            <div
              className="mx-auto mb-6"
              style={{ width: 80, height: 3, backgroundColor: "#C9A84C" }}
            />
            <p
              className="font-body text-lg max-w-xl mx-auto"
              style={{ color: "#8A8A8A" }}
            >
              Deep-dives from the RB Production team on film, production, and
              storytelling.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category filter */}
      <section
        className="sticky top-16 lg:top-20 z-30 py-4 px-6"
        style={{
          backgroundColor: "rgba(10,10,10,0.95)",
          borderBottom: "1px solid rgba(201,168,76,0.1)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              data-ocid={`blog.filter.${cat.toLowerCase().replace(/[\s&]+/g, "_")}`}
              onClick={() => setActiveCategory(cat)}
              className="font-mono-accent text-xs uppercase-spaced px-4 py-2 transition-smooth"
              style={{
                backgroundColor:
                  activeCategory === cat ? "#C9A84C" : "transparent",
                color: activeCategory === cat ? "#0A0A0A" : "#F5F0E8",
                border: `1px solid ${activeCategory === cat ? "#C9A84C" : "rgba(201,168,76,0.3)"}`,
              }}
              onMouseEnter={(e) => {
                if (activeCategory !== cat) {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "#C9A84C";
                  (e.currentTarget as HTMLElement).style.color = "#C9A84C";
                }
              }}
              onMouseLeave={(e) => {
                if (activeCategory !== cat) {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(201,168,76,0.3)";
                  (e.currentTarget as HTMLElement).style.color = "#F5F0E8";
                }
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Post grid */}
      <section
        className="max-w-7xl mx-auto px-6 lg:px-8 py-16"
        data-ocid="blog.grid"
      >
        {filtered.length === 0 ? (
          <div className="text-center py-24" data-ocid="blog.empty_state">
            <p className="font-display text-2xl" style={{ color: "#F5F0E8" }}>
              No posts in this category yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="mt-6 font-mono-accent text-xs uppercase-spaced px-6 py-3 border transition-smooth"
              style={{ borderColor: "#C9A84C", color: "#C9A84C" }}
            >
              View All Posts
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post, i) => (
              <BlogCard key={post.id} post={post} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* CTA strip */}
      <section
        className="py-16 px-6"
        style={{
          backgroundColor: "#111111",
          borderTop: "1px solid rgba(201,168,76,0.1)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p
            className="font-mono-accent text-xs uppercase-spaced mb-4"
            style={{ color: "#C9A84C" }}
          >
            Ready to create?
          </p>
          <h2
            className="font-display text-3xl md:text-4xl font-bold mb-6"
            style={{ color: "#F5F0E8" }}
          >
            Let's Make Something Cinematic
          </h2>
          <Link
            to="/contact"
            data-ocid="blog.cta_button"
            className="inline-flex items-center px-8 py-4 font-mono-accent text-sm uppercase-spaced transition-smooth border"
            style={{ borderColor: "#C9A84C", color: "#C9A84C" }}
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
            Get a Quote
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
