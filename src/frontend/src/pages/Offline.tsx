export default function Offline() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      <div
        className="font-display font-bold mb-2"
        style={{
          fontSize: "clamp(64px, 10vw, 96px)",
          color: "#C9A84C",
          lineHeight: 1,
        }}
      >
        RB
      </div>
      <div
        className="font-mono-accent uppercase-spaced text-sm mb-12"
        style={{ color: "#F5F0E8", opacity: 0.6 }}
      >
        PRODUCTION
      </div>
      <h1
        className="font-display text-3xl md:text-4xl font-semibold mb-6 max-w-xl"
        style={{ color: "#F5F0E8" }}
      >
        You&apos;re offline — but our work endures.
      </h1>
      <p className="font-body text-lg max-w-md" style={{ color: "#8A8A8A" }}>
        Reconnect to continue exploring RB Production.
      </p>
    </div>
  );
}
