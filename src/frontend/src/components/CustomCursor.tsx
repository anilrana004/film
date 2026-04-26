import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isViewHovering, setIsViewHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mousePos = useRef({ x: 0, y: 0 });
  const circlePos = useRef({ x: 0, y: 0 });
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    // Detect touch device — don't show custom cursor
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) return;

    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
      }

      // Check hovered element for class
      const target = e.target as HTMLElement;
      const isLink =
        target.closest(
          "a, button, [role='button'], input, select, textarea",
        ) !== null;
      const isImage = target.closest("img, .cursor-view") !== null;
      setIsHovering(isLink && !isImage);
      setIsViewHovering(!!isImage);
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      circlePos.current.x = lerp(circlePos.current.x, mousePos.current.x, 0.12);
      circlePos.current.y = lerp(circlePos.current.y, mousePos.current.y, 0.12);
      if (circleRef.current) {
        circleRef.current.style.transform = `translate(${circlePos.current.x - 16}px, ${circlePos.current.y - 16}px)`;
      }
      animFrameRef.current = requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", handleMouseMove);
    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  if (!isVisible) return null;

  const circleSize = isHovering || isViewHovering ? 48 : 32;

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none rounded-full transition-all duration-150"
        style={{
          width: isHovering || isViewHovering ? 0 : 8,
          height: isHovering || isViewHovering ? 0 : 8,
          backgroundColor: "#C9A84C",
          willChange: "transform",
        }}
      />
      {/* Circle */}
      <div
        ref={circleRef}
        className="fixed top-0 left-0 z-[9997] pointer-events-none rounded-full flex items-center justify-center transition-all duration-200"
        style={{
          width: circleSize,
          height: circleSize,
          marginLeft: -(circleSize / 2 - 16),
          marginTop: -(circleSize / 2 - 16),
          border: "1px solid #C9A84C",
          backgroundColor:
            isHovering || isViewHovering
              ? "rgba(201,168,76,0.15)"
              : "transparent",
          willChange: "transform",
        }}
      >
        {isViewHovering && (
          <span
            className="font-mono-accent text-[8px] uppercase-spaced"
            style={{ color: "#C9A84C", letterSpacing: "0.15em" }}
          >
            VIEW
          </span>
        )}
      </div>
    </>
  );
}
