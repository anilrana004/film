import { Camera, CheckCircle2, MapPin, Tag, Users } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { caseStudies } from "../data";
import {
  fadeLeftVariants,
  fadeRightVariants,
  fadeUpVariants,
  staggerContainerVariants,
  viewportOnce,
} from "../lib/animations";
import { cinematicStyle, heroOverlayStyle } from "../lib/imageFilter";

export default function CaseStudyDetail() {
  const { slug } = useParams<{ slug: string }>();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const study = caseStudies.find((cs) => cs.slug === slug);

  if (!study) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
        style={{ backgroundColor: "#0A0A0A" }}
        data-ocid="case-study-detail.not-found"
      >
        <p
          className="font-mono-accent uppercase mb-4"
          style={{ color: "#C9A84C", fontSize: "11px", letterSpacing: "0.2em" }}
        >
          404
        </p>
        <h1
          className="font-display mb-6"
          style={{ color: "#F5F0E8", fontSize: "clamp(28px, 5vw, 48px)" }}
        >
          Case study not found.
        </h1>
        <Link
          to="/case-studies"
          className="font-body transition-smooth"
          style={{ color: "#C9A84C", fontSize: "16px" }}
          data-ocid="case-study-detail.back_link"
        >
          ← Back to Case Studies
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>
          {study.title} — {study.client} | RB Production Case Study
        </title>
        <meta
          name="description"
          content={`Case study: ${study.title} for ${study.client}. ${study.category}. See the challenge, solution, and results from RB Production.`}
        />
      </Helmet>

      {/* 1. Hero */}
      <section
        className="relative flex items-end overflow-hidden"
        style={{ minHeight: "75vh" }}
        data-ocid="case-study-detail.hero"
      >
        <img
          src={study.image}
          alt={study.title}
          className="absolute inset-0 w-full h-full object-cover"
          style={cinematicStyle}
        />
        <div className="absolute inset-0" style={heroOverlayStyle} />
        <div className="relative z-10 w-full px-6 pb-16 max-w-7xl mx-auto">
          <motion.span
            className="font-mono-accent uppercase inline-block mb-4 px-3 py-1"
            style={{
              fontSize: "10px",
              backgroundColor: "rgba(201,168,76,0.9)",
              color: "#0A0A0A",
              fontWeight: 700,
              letterSpacing: "0.15em",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {study.category}
          </motion.span>
          <motion.h1
            className="font-display block mb-3"
            style={{
              color: "#F5F0E8",
              fontSize: "clamp(36px, 5vw, 72px)",
              lineHeight: 1.05,
              maxWidth: "900px",
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {study.title}
          </motion.h1>
          <motion.p
            className="font-body"
            style={{ color: "#C9A84C", fontSize: "16px" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {study.client}
          </motion.p>
        </div>
      </section>

      {/* 2. Project Overview Card */}
      <section
        className="px-6 py-12"
        style={{ backgroundColor: "#0A0A0A" }}
        data-ocid="case-study-detail.overview"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-0"
            style={{
              backgroundColor: "#111111",
              border: "1px solid rgba(201,168,76,0.2)",
            }}
            initial="hidden"
            whileInView="visible"
            variants={staggerContainerVariants}
            viewport={viewportOnce}
          >
            {[
              { label: "Client", value: study.client },
              { label: "Category", value: study.category },
              { label: "Duration", value: study.duration },
              { label: "Format", value: study.format },
              { label: "Timeline", value: study.timeline },
              { label: "Crew", value: study.crewSize },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                variants={fadeUpVariants}
                className="p-5 min-w-0"
                style={{
                  borderRight:
                    i < 5 ? "1px solid rgba(255,255,255,0.06)" : "none",
                  borderBottom: "1px solid transparent",
                }}
              >
                <p
                  className="font-mono-accent uppercase mb-2"
                  style={{
                    fontSize: "9px",
                    color: "#C9A84C",
                    letterSpacing: "0.15em",
                  }}
                >
                  {item.label}
                </p>
                <p
                  className="font-body break-words"
                  style={{
                    color: "#F5F0E8",
                    fontSize: "13px",
                    lineHeight: 1.4,
                  }}
                >
                  {item.value}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. Stats Grid */}
      <section
        className="px-6 py-16"
        style={{ backgroundColor: "#111111" }}
        data-ocid="case-study-detail.stats"
      >
        <div className="max-w-7xl mx-auto">
          <motion.p
            className="font-mono-accent uppercase mb-10"
            style={{
              fontSize: "10px",
              color: "#C9A84C",
              letterSpacing: "0.2em",
            }}
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={viewportOnce}
          >
            Key Results
          </motion.p>
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-0"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            style={{ border: "1px solid rgba(201,168,76,0.15)" }}
          >
            {study.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeUpVariants}
                data-ocid={`case-study-detail.result.${i + 1}`}
                className="p-8 text-center"
                style={{
                  borderRight:
                    i % 2 === 0 ? "1px solid rgba(201,168,76,0.1)" : "none",
                  borderBottom:
                    i < 2 ? "1px solid rgba(201,168,76,0.1)" : "none",
                }}
              >
                <p
                  className="font-display mb-3"
                  style={{
                    color: "#C9A84C",
                    fontSize: "clamp(32px, 4vw, 52px)",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </p>
                <p
                  className="font-body uppercase"
                  style={{
                    color: "#8A8A8A",
                    fontSize: "11px",
                    letterSpacing: "0.12em",
                  }}
                >
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. Challenge + Solution — Two columns */}
      <section
        className="px-6 py-16 lg:py-24"
        style={{ backgroundColor: "#0A0A0A" }}
        data-ocid="case-study-detail.challenge"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Challenge */}
          <motion.div
            variants={fadeLeftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <p
              className="font-mono-accent uppercase mb-6"
              style={{
                fontSize: "10px",
                color: "#C9A84C",
                letterSpacing: "0.2em",
              }}
            >
              The Challenge
            </p>
            <p
              className="font-body"
              style={{ color: "#8A8A8A", fontSize: "16px", lineHeight: 1.85 }}
            >
              {study.challenge}
            </p>
          </motion.div>

          {/* Solution */}
          <motion.div
            variants={fadeRightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <p
              className="font-mono-accent uppercase mb-6"
              style={{
                fontSize: "10px",
                color: "#C9A84C",
                letterSpacing: "0.2em",
              }}
            >
              Our Solution
            </p>
            <p
              className="font-body"
              style={{ color: "#8A8A8A", fontSize: "16px", lineHeight: 1.85 }}
            >
              {study.solution}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 5. Results */}
      <section
        className="px-6 py-16"
        style={{ backgroundColor: "#111111" }}
        data-ocid="case-study-detail.results"
      >
        <div className="max-w-4xl mx-auto">
          <motion.p
            className="font-mono-accent uppercase mb-8"
            style={{
              fontSize: "10px",
              color: "#C9A84C",
              letterSpacing: "0.2em",
            }}
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={viewportOnce}
          >
            The Results
          </motion.p>
          <motion.blockquote
            className="pl-6 py-2"
            style={{ borderLeft: "4px solid #C9A84C" }}
            initial="hidden"
            whileInView="visible"
            variants={fadeLeftVariants}
            viewport={viewportOnce}
          >
            <p
              className="font-display italic"
              style={{
                color: "#F5F0E8",
                fontSize: "clamp(18px, 2vw, 24px)",
                lineHeight: 1.6,
              }}
            >
              {study.results}
            </p>
          </motion.blockquote>
        </div>
      </section>

      {/* 6. Production Details */}
      <section
        className="px-6 py-16"
        style={{ backgroundColor: "#0A0A0A" }}
        data-ocid="case-study-detail.production"
      >
        <div className="max-w-7xl mx-auto">
          <motion.p
            className="font-mono-accent uppercase mb-10"
            style={{
              fontSize: "10px",
              color: "#C9A84C",
              letterSpacing: "0.2em",
            }}
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={viewportOnce}
          >
            Production Details
          </motion.p>

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {/* Locations */}
            <motion.div
              variants={fadeUpVariants}
              className="p-6"
              style={{
                backgroundColor: "#111111",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              data-ocid="case-study-detail.locations"
            >
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={16} style={{ color: "#C9A84C" }} />
                <p
                  className="font-mono-accent uppercase"
                  style={{
                    fontSize: "10px",
                    color: "#C9A84C",
                    letterSpacing: "0.15em",
                  }}
                >
                  Locations
                </p>
              </div>
              <ul className="space-y-2">
                {study.locations.map((loc) => (
                  <li key={loc} className="flex items-center gap-2">
                    <span style={{ color: "#C9A84C", fontSize: "12px" }}>
                      —
                    </span>
                    <span
                      className="font-body"
                      style={{ color: "#F5F0E8", fontSize: "14px" }}
                    >
                      {loc}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Crew */}
            <motion.div
              variants={fadeUpVariants}
              className="p-6"
              style={{
                backgroundColor: "#111111",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              data-ocid="case-study-detail.crew"
            >
              <div className="flex items-center gap-2 mb-4">
                <Users size={16} style={{ color: "#C9A84C" }} />
                <p
                  className="font-mono-accent uppercase"
                  style={{
                    fontSize: "10px",
                    color: "#C9A84C",
                    letterSpacing: "0.15em",
                  }}
                >
                  Crew
                </p>
              </div>
              <p
                className="font-body"
                style={{ color: "#F5F0E8", fontSize: "14px", lineHeight: 1.6 }}
              >
                {study.crewSize}
              </p>
            </motion.div>

            {/* Equipment */}
            <motion.div
              variants={fadeUpVariants}
              className="p-6"
              style={{
                backgroundColor: "#111111",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              data-ocid="case-study-detail.equipment"
            >
              <div className="flex items-center gap-2 mb-4">
                <Camera size={16} style={{ color: "#C9A84C" }} />
                <p
                  className="font-mono-accent uppercase"
                  style={{
                    fontSize: "10px",
                    color: "#C9A84C",
                    letterSpacing: "0.15em",
                  }}
                >
                  Equipment
                </p>
              </div>
              <ul className="space-y-2">
                {study.equipment.map((eq) => (
                  <li key={eq} className="flex items-start gap-2">
                    <CheckCircle2
                      size={14}
                      style={{ color: "#C9A84C", flexShrink: 0, marginTop: 2 }}
                    />
                    <span
                      className="font-body"
                      style={{
                        color: "#F5F0E8",
                        fontSize: "13px",
                        lineHeight: 1.5,
                      }}
                    >
                      {eq}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 7. Tags */}
      <section
        className="px-6 py-10"
        style={{ backgroundColor: "#111111" }}
        data-ocid="case-study-detail.tags"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="flex flex-wrap items-center gap-3"
            initial="hidden"
            whileInView="visible"
            variants={staggerContainerVariants}
            viewport={viewportOnce}
          >
            <div className="flex items-center gap-2 mr-2">
              <Tag size={14} style={{ color: "#C9A84C" }} />
              <span
                className="font-mono-accent uppercase"
                style={{
                  fontSize: "9px",
                  color: "#8A8A8A",
                  letterSpacing: "0.2em",
                }}
              >
                Filed Under
              </span>
            </div>
            {study.tags.map((tag, i) => (
              <motion.span
                key={tag}
                variants={fadeUpVariants}
                data-ocid={`case-study-detail.tag.${i + 1}`}
                className="font-mono-accent uppercase"
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.12em",
                  color: "#C9A84C",
                  border: "1px solid rgba(201,168,76,0.35)",
                  background: "rgba(201,168,76,0.07)",
                  padding: "5px 14px",
                }}
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 8. CTA */}
      <section
        className="px-6 py-24 text-center"
        style={{ backgroundColor: "#0A0A0A" }}
        data-ocid="case-study-detail.cta"
      >
        <div className="max-w-2xl mx-auto">
          <motion.p
            className="font-mono-accent uppercase mb-4"
            style={{
              fontSize: "10px",
              color: "#C9A84C",
              letterSpacing: "0.2em",
            }}
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={viewportOnce}
          >
            Your Turn
          </motion.p>
          <motion.h2
            className="font-display mb-8"
            style={{
              color: "#F5F0E8",
              fontSize: "clamp(28px, 4vw, 44px)",
              lineHeight: 1.2,
            }}
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={viewportOnce}
          >
            Ready To Create Something This Powerful?
          </motion.h2>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial="hidden"
            whileInView="visible"
            variants={fadeRightVariants}
            viewport={viewportOnce}
          >
            <Link
              to="/contact"
              className="inline-block font-body font-medium px-8 py-4 transition-smooth hover:opacity-90"
              style={{
                backgroundColor: "#C9A84C",
                color: "#0A0A0A",
                fontSize: "16px",
                letterSpacing: "0.05em",
              }}
              data-ocid="case-study-detail.start_project_button"
            >
              Start Your Project →
            </Link>
            <Link
              to="/case-studies"
              className="inline-block font-body font-medium px-8 py-4 transition-smooth"
              style={{
                border: "1px solid rgba(201,168,76,0.4)",
                color: "#C9A84C",
                fontSize: "16px",
              }}
              data-ocid="case-study-detail.back_link"
            >
              ← All Case Studies
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
