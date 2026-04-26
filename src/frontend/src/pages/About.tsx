import { motion } from "motion/react";
import { Helmet } from "react-helmet-async";
import { milestones, teamMembers } from "../data/index";
import {
  fadeInVariants,
  fadeLeftVariants,
  fadeRightVariants,
  fadeUpVariants,
  staggerContainerVariants,
  viewportOnce,
} from "../lib/animations";

const values = [
  {
    number: "01",
    title: "Truth First",
    body: "We never over-stylize at the expense of authenticity. Every film we make starts with a question: what is the real story here? Style serves truth. Never the other way around.",
  },
  {
    number: "02",
    title: "Craft Over Volume",
    body: "We take fewer projects to deliver better work. We'd rather spend three extra days in the edit suite than rush a frame out the door. Our reputation is built on the quality of our work, not the size of our backlog.",
  },
  {
    number: "03",
    title: "Roots In Uttarakhand",
    body: "We bring a mountain sensibility to every frame — unhurried, honest, and rooted in place. Whether we're shooting in Delhi or Dehradun, the mountains are always in our lens.",
  },
];

// ─── Hero ──────────────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1920&q=80')",
          filter: "brightness(0.6) contrast(1.05) saturate(0.85)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,10,10,0.6), rgba(10,10,10,0.3))",
        }}
      />
      <motion.div
        className="relative z-10 text-center px-6"
        variants={fadeInVariants}
        initial="hidden"
        animate="visible"
      >
        <p
          className="font-mono-accent uppercase text-sm mb-6"
          style={{ color: "#C9A84C", letterSpacing: "0.2em" }}
        >
          THE RATURI BROTHERS.
        </p>
        <h1
          className="font-display text-cream text-balance"
          style={{ fontSize: "clamp(36px, 5vw, 64px)", lineHeight: 1.15 }}
        >
          Two Brothers. One Camera.
          <br />A Thousand Stories.
        </h1>
      </motion.div>
    </section>
  );
}

// ─── Origin Story ──────────────────────────────────────────────────────────────
function OriginSection() {
  const paragraphs = [
    "Nestled in the Doon Valley, with the Shivalik hills as their backdrop and the Garhwal Himalayas as their muse, the Raturi brothers grew up surrounded by breathtaking landscapes and rich Pahadi culture — a culture often undocumented, frequently overlooked, and quietly disappearing.",
    "It was this realization — that the most profound stories were going untold — that led them to pick up a camera.",
    "What started as local event coverage and wedding photography in Dehradun evolved, project by project, into a full-scale production company. The brothers invested in professional cinema gear, built a post-production suite, assembled a crew of passionate collaborators, and developed a distinct visual language: warm, honest, rooted in place, and unafraid of emotion.",
    "Today, Raturi Brothers Enterprise — known creatively as RB Production — has worked on over 200 projects across Uttarakhand, Delhi NCR, Punjab, and beyond. Their work spans weddings, documentaries, corporate productions, government commissions, NGO films, and commercial campaigns.",
  ];

  return (
    <section
      data-ocid="about.story_section"
      className="py-28 px-6"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="space-y-8"
        >
          <motion.p
            variants={fadeUpVariants}
            className="font-mono-accent text-xs uppercase"
            style={{ color: "#C9A84C", letterSpacing: "0.2em" }}
          >
            Our Story
          </motion.p>
          <motion.h2
            variants={fadeUpVariants}
            className="font-display text-cream"
            style={{ fontSize: "clamp(32px, 4vw, 48px)" }}
          >
            Where It All Began.
          </motion.h2>

          <div className="space-y-6">
            {paragraphs.map((para) => (
              <motion.p
                key={para.slice(0, 30)}
                variants={fadeUpVariants}
                className="font-body leading-[1.8]"
                style={{ fontSize: "16px", color: "#8A8A8A" }}
              >
                {para}
              </motion.p>
            ))}
            <motion.p
              variants={fadeUpVariants}
              className="font-display italic"
              style={{ fontSize: "18px", color: "#C9A84C" }}
            >
              But no matter the format, the mission stays the same: Frame it
              honestly. Tell it beautifully. Make it last.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Team ──────────────────────────────────────────────────────────────────────
function TeamSection() {
  return (
    <section
      data-ocid="about.team_section"
      className="py-28 px-6"
      style={{ backgroundColor: "#111111" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-16"
        >
          <motion.p
            variants={fadeUpVariants}
            className="font-mono-accent text-xs uppercase mb-4"
            style={{ color: "#C9A84C", letterSpacing: "0.2em" }}
          >
            The Team
          </motion.p>
          <motion.h2
            variants={fadeUpVariants}
            className="font-display text-cream"
            style={{ fontSize: "clamp(28px, 3.5vw, 44px)" }}
          >
            The People Behind The Lens.
          </motion.h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              data-ocid={`about.team_card.${index + 1}`}
              variants={fadeUpVariants}
              className="group p-6 border transition-smooth"
              style={{
                backgroundColor: "#181818",
                borderColor: "rgba(255,255,255,0.05)",
              }}
              whileHover={{
                borderColor: "rgba(201,168,76,0.3)",
                y: -4,
                transition: { duration: 0.2 },
              }}
            >
              <div className="aspect-square overflow-hidden mb-0">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  style={{ filter: "brightness(0.9) contrast(1.05)" }}
                />
              </div>
              <div className="mt-4 space-y-2">
                <h3
                  className="font-display text-cream"
                  style={{ fontSize: "20px" }}
                >
                  {member.name}
                </h3>
                <p
                  className="font-mono-accent text-[11px] uppercase"
                  style={{ color: "#C9A84C", letterSpacing: "0.15em" }}
                >
                  {member.title}
                </p>
                <p
                  className="font-body leading-[1.6]"
                  style={{ fontSize: "14px", color: "#8A8A8A" }}
                >
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Values ────────────────────────────────────────────────────────────────────
function ValuesSection() {
  return (
    <section
      data-ocid="about.values_section"
      className="py-28 px-6"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-16"
        >
          <motion.p
            variants={fadeUpVariants}
            className="font-mono-accent text-xs uppercase mb-4"
            style={{ color: "#C9A84C", letterSpacing: "0.2em" }}
          >
            What We Believe
          </motion.p>
          <motion.h2
            variants={fadeUpVariants}
            className="font-display text-cream"
            style={{ fontSize: "clamp(28px, 3.5vw, 44px)" }}
          >
            Three Principles. Every Project.
          </motion.h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {values.map((value) => (
            <motion.div
              key={value.number}
              data-ocid={`about.value_card.${value.number}`}
              variants={fadeUpVariants}
              className="relative flex flex-col justify-between p-10 border border-b-2 overflow-hidden"
              style={{
                backgroundColor: "#111111",
                borderColor: "rgba(201,168,76,0.1)",
                borderBottomColor: "rgba(201,168,76,0.5)",
                minHeight: "320px",
              }}
            >
              {/* Decorative number */}
              <span
                className="absolute top-4 right-6 font-display select-none pointer-events-none"
                style={{
                  fontSize: "96px",
                  color: "rgba(201,168,76,0.07)",
                  lineHeight: 1,
                }}
              >
                {value.number}
              </span>
              <div className="relative z-10">
                <h3
                  className="font-display text-cream mb-4"
                  style={{ fontSize: "28px" }}
                >
                  {value.title}
                </h3>
                <p
                  className="font-body leading-[1.8]"
                  style={{ fontSize: "16px", color: "#8A8A8A" }}
                >
                  {value.body}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Timeline ──────────────────────────────────────────────────────────────────
function TimelineSection() {
  return (
    <section
      data-ocid="about.timeline_section"
      className="py-28 px-6"
      style={{ backgroundColor: "#111111" }}
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-20"
        >
          <motion.p
            variants={fadeUpVariants}
            className="font-mono-accent text-xs uppercase mb-4"
            style={{ color: "#C9A84C", letterSpacing: "0.2em" }}
          >
            Our Journey
          </motion.p>
          <motion.h2
            variants={fadeUpVariants}
            className="font-display text-cream"
            style={{ fontSize: "clamp(28px, 3.5vw, 44px)" }}
          >
            Eight Years In The Making.
          </motion.h2>
        </motion.div>

        {/* Timeline container */}
        <div className="relative">
          {/* Center vertical line — desktop */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px hidden md:block"
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgba(201,168,76,0.25) 10%, rgba(201,168,76,0.25) 90%, transparent)",
              transform: "translateX(-50%)",
            }}
          />
          {/* Left vertical line — mobile */}
          <div
            className="absolute left-4 top-0 bottom-0 w-px md:hidden"
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgba(201,168,76,0.3) 10%, rgba(201,168,76,0.3) 90%, transparent)",
            }}
          />

          <div className="space-y-12 md:space-y-0">
            {milestones.map((milestone, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={milestone.year}
                  data-ocid={`about.timeline_item.${index + 1}`}
                  className="relative flex items-center md:justify-center"
                  variants={isLeft ? fadeLeftVariants : fadeRightVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                >
                  {/* Desktop two-column layout */}
                  <div className="hidden md:flex w-full items-center mb-12">
                    {/* Left content (odd items) */}
                    <div
                      className={`w-5/12 ${isLeft ? "text-right pr-12" : ""}`}
                    >
                      {isLeft && (
                        <div>
                          <p
                            className="font-mono-accent text-sm uppercase mb-2"
                            style={{
                              color: "#C9A84C",
                              letterSpacing: "0.15em",
                            }}
                          >
                            {milestone.year}
                          </p>
                          <p
                            className="font-display text-cream"
                            style={{ fontSize: "18px", lineHeight: 1.5 }}
                          >
                            {milestone.event}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Center dot */}
                    <div className="w-2/12 flex justify-center flex-shrink-0">
                      <div
                        className="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                        style={{
                          borderColor: "#C9A84C",
                          backgroundColor: "#111111",
                        }}
                      >
                        <div
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: "#F5F0E8" }}
                        />
                      </div>
                    </div>

                    {/* Right content (even items) */}
                    <div className={`w-5/12 ${!isLeft ? "pl-12" : ""}`}>
                      {!isLeft && (
                        <div>
                          <p
                            className="font-mono-accent text-sm uppercase mb-2"
                            style={{
                              color: "#C9A84C",
                              letterSpacing: "0.15em",
                            }}
                          >
                            {milestone.year}
                          </p>
                          <p
                            className="font-display text-cream"
                            style={{ fontSize: "18px", lineHeight: 1.5 }}
                          >
                            {milestone.event}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Mobile left-aligned layout */}
                  <div className="flex md:hidden items-start gap-6 pl-12 w-full">
                    {/* Gold dot on the line */}
                    <div
                      className="absolute left-[10px] top-1 w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                      style={{
                        borderColor: "#C9A84C",
                        backgroundColor: "#111111",
                      }}
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: "#F5F0E8" }}
                      />
                    </div>
                    <div>
                      <p
                        className="font-mono-accent text-xs uppercase mb-1"
                        style={{ color: "#C9A84C", letterSpacing: "0.15em" }}
                      >
                        {milestone.year}
                      </p>
                      <p
                        className="font-display text-cream"
                        style={{ fontSize: "17px", lineHeight: 1.5 }}
                      >
                        {milestone.event}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function About() {
  return (
    <>
      <Helmet>
        <title>
          About RB Production | The Raturi Brothers Story — Dehradun
        </title>
        <meta
          name="description"
          content="Meet the Raturi Brothers — the team behind RB Production, Uttarakhand's premier cinematic production house. Our story, team, and values."
        />
      </Helmet>

      <HeroSection />
      <OriginSection />
      <TeamSection />
      <ValuesSection />
      <TimelineSection />
    </>
  );
}
