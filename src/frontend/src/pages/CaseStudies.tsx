import { motion } from "motion/react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { caseStudies } from "../data";
import {
  fadeLeftVariants,
  fadeRightVariants,
  fadeUpVariants,
  staggerContainerVariants,
  viewportOnce,
} from "../lib/animations";
import { cinematicStyle } from "../lib/imageFilter";

export default function CaseStudies() {
  return (
    <>
      <Helmet>
        <title>Case Studies | RB Production — Award-Winning Films</title>
        <meta
          name="description"
          content="Deep dives into how RB Production crafted brand films, TVCs, documentaries, and event coverage that delivered real results for clients across India."
        />
      </Helmet>

      {/* Cinematic Hero */}
      <section
        className="relative py-32 lg:py-48 overflow-hidden"
        style={{ backgroundColor: "#0A0A0A" }}
        data-ocid="case-studies.page"
      >
        {/* Background texture */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.3) saturate(0)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.6), rgba(10,10,10,0.95))",
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.p
            className="font-mono-accent uppercase mb-4"
            style={{
              color: "#C9A84C",
              fontSize: "12px",
              letterSpacing: "0.2em",
            }}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
          >
            DEEP DIVES
          </motion.p>
          <motion.h1
            className="font-display mb-6"
            style={{
              color: "#F5F0E8",
              fontSize: "clamp(40px, 6vw, 72px)",
              lineHeight: 1.1,
            }}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
          >
            Our Work Speaks
            <br />
            <span style={{ color: "#C9A84C" }}>for Itself.</span>
          </motion.h1>
          <motion.p
            className="font-body mx-auto"
            style={{
              color: "#8A8A8A",
              fontSize: "18px",
              lineHeight: 1.7,
              maxWidth: "42rem",
            }}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
          >
            A transparent look at what we set out to do, how we executed it, and
            the measurable impact it delivered for each client.
          </motion.p>
        </div>
      </section>

      {/* Alternating Case Studies */}
      <section
        className="py-8"
        style={{ backgroundColor: "#0A0A0A" }}
        data-ocid="case-studies.list"
      >
        {caseStudies.map((study, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.article
              key={study.id}
              data-ocid={`case-studies.item.${index + 1}`}
              className="py-16 lg:py-24 border-b"
              style={{ borderColor: "rgba(255,255,255,0.06)" }}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={staggerContainerVariants}
            >
              <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                    !isEven ? "lg:flex lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Image Side */}
                  <motion.div
                    variants={isEven ? fadeLeftVariants : fadeRightVariants}
                    className="relative group overflow-hidden"
                    style={{ borderRadius: "2px" }}
                  >
                    <div
                      className="overflow-hidden"
                      style={{ aspectRatio: "4/3" }}
                    >
                      <img
                        src={study.image}
                        alt={study.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        style={cinematicStyle}
                        loading="lazy"
                      />
                    </div>
                    {/* Category badge over image */}
                    <div className="absolute top-4 left-4">
                      <span
                        className="font-mono-accent uppercase px-3 py-1"
                        style={{
                          fontSize: "10px",
                          letterSpacing: "0.15em",
                          backgroundColor: "rgba(201,168,76,0.9)",
                          color: "#0A0A0A",
                          fontWeight: 700,
                        }}
                      >
                        {study.category}
                      </span>
                    </div>
                  </motion.div>

                  {/* Text Side */}
                  <motion.div
                    variants={isEven ? fadeRightVariants : fadeLeftVariants}
                    className="flex flex-col gap-5"
                  >
                    {/* Client name */}
                    <p
                      className="font-mono-accent uppercase"
                      style={{
                        color: "#C9A84C",
                        fontSize: "11px",
                        letterSpacing: "0.2em",
                      }}
                    >
                      {study.client}
                    </p>

                    {/* Title */}
                    <h2
                      className="font-display"
                      style={{
                        color: "#F5F0E8",
                        fontSize: "clamp(28px, 4vw, 44px)",
                        lineHeight: 1.15,
                      }}
                    >
                      {study.title}
                    </h2>

                    {/* Meta row */}
                    <div className="flex flex-wrap gap-3">
                      {[study.format, study.timeline, study.duration].map(
                        (meta) => (
                          <span
                            key={meta}
                            className="font-mono-accent uppercase"
                            style={{
                              fontSize: "10px",
                              letterSpacing: "0.12em",
                              color: "#8A8A8A",
                              border: "1px solid rgba(255,255,255,0.1)",
                              padding: "4px 10px",
                            }}
                          >
                            {meta}
                          </span>
                        ),
                      )}
                    </div>

                    {/* Challenge excerpt */}
                    <p
                      className="font-body line-clamp-3"
                      style={{
                        color: "#8A8A8A",
                        fontSize: "15px",
                        lineHeight: 1.75,
                      }}
                    >
                      {study.challenge}
                    </p>

                    {/* Stats row */}
                    <div
                      className="grid grid-cols-4 gap-0 mt-2"
                      style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
                    >
                      {study.stats.map((stat, si) => (
                        <div
                          key={stat.label}
                          className="pt-4 pr-4"
                          style={{
                            borderRight:
                              si < study.stats.length - 1
                                ? "1px solid rgba(255,255,255,0.06)"
                                : "none",
                          }}
                        >
                          <p
                            className="font-display"
                            style={{
                              color: "#C9A84C",
                              fontSize: "clamp(18px, 2.5vw, 26px)",
                              lineHeight: 1.1,
                            }}
                          >
                            {stat.value}
                          </p>
                          <p
                            className="font-body mt-1"
                            style={{
                              color: "#8A8A8A",
                              fontSize: "11px",
                              lineHeight: 1.4,
                            }}
                          >
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {study.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-accent uppercase"
                          style={{
                            fontSize: "9px",
                            letterSpacing: "0.12em",
                            color: "#C9A84C",
                            border: "1px solid rgba(201,168,76,0.25)",
                            background: "rgba(201,168,76,0.05)",
                            padding: "3px 8px",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="pt-2">
                      <Link
                        to={`/case-studies/${study.slug}`}
                        data-ocid={`case-studies.link.${index + 1}`}
                        className="inline-flex items-center gap-2 font-body font-medium transition-smooth"
                        style={{
                          color: "#0A0A0A",
                          backgroundColor: "#C9A84C",
                          padding: "12px 24px",
                          fontSize: "13px",
                          textDecoration: "none",
                          letterSpacing: "0.04em",
                        }}
                        onMouseEnter={(e) => {
                          (
                            e.currentTarget as HTMLElement
                          ).style.backgroundColor = "#dbbe6a";
                        }}
                        onMouseLeave={(e) => {
                          (
                            e.currentTarget as HTMLElement
                          ).style.backgroundColor = "#C9A84C";
                        }}
                      >
                        Read Full Case Study →
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* CTA Section */}
      <section
        className="px-6 py-24 text-center"
        style={{ backgroundColor: "#111111" }}
        data-ocid="case-studies.cta"
      >
        <div className="max-w-2xl mx-auto">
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
            Ready To Be Our Next Success Story?
          </motion.h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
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
              data-ocid="case-studies.cta_button"
            >
              Start Your Project
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
