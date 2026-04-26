import { motion } from "motion/react";
import { useEffect } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.06'/%3E%3C/svg%3E")`,
          opacity: 0.5,
        }}
      />

      {/* Top letterbox bar */}
      <motion.div
        className="absolute top-0 left-0 right-0 z-10"
        style={{ height: "15vh", backgroundColor: "#000" }}
        initial={{ y: 0 }}
        animate={{ y: "-100%" }}
        transition={{ duration: 0.7, delay: 0.9, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Bottom letterbox bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 z-10"
        style={{ height: "15vh", backgroundColor: "#000" }}
        initial={{ y: 0 }}
        animate={{ y: "100%" }}
        transition={{ duration: 0.7, delay: 0.9, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Logo content */}
      <motion.div
        className="flex flex-col items-center gap-3 z-20"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div
          className="font-display font-bold"
          style={{
            fontSize: "clamp(64px, 10vw, 96px)",
            color: "#C9A84C",
            lineHeight: 1,
          }}
        >
          RB
        </div>
        <div
          className="font-mono-accent uppercase-spaced tracking-[0.4em] text-sm"
          style={{ color: "#F5F0E8", opacity: 0.8 }}
        >
          PRODUCTION
        </div>
        {/* Thin gold loader bar */}
        <motion.div
          className="mt-6 h-px rounded-full overflow-hidden"
          style={{ width: 120, backgroundColor: "rgba(201,168,76,0.2)" }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: "#C9A84C" }}
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
