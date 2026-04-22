"use client";

/**
 * Lightweight CSS-animated decorative elements (pink dots, leaf silhouettes)
 * scattered throughout the page. No canvas — pure CSS animations.
 */
export function FloatingElements() {
  // Predefined positions for organic scattering
  const dots = [
    { top: "12%", left: "5%", size: 4, delay: 0, duration: 6 },
    { top: "18%", left: "88%", size: 3, delay: 1.2, duration: 7 },
    { top: "35%", left: "92%", size: 5, delay: 0.5, duration: 5.5 },
    { top: "42%", left: "3%", size: 3, delay: 2, duration: 8 },
    { top: "55%", left: "95%", size: 4, delay: 0.8, duration: 6.5 },
    { top: "65%", left: "7%", size: 3, delay: 1.5, duration: 7.5 },
    { top: "78%", left: "90%", size: 5, delay: 0.3, duration: 5 },
    { top: "85%", left: "4%", size: 4, delay: 2.5, duration: 6 },
    { top: "25%", left: "15%", size: 2, delay: 3, duration: 9 },
    { top: "48%", left: "85%", size: 3, delay: 1.8, duration: 7 },
    { top: "70%", left: "12%", size: 2, delay: 0.7, duration: 8.5 },
    { top: "92%", left: "80%", size: 3, delay: 1, duration: 6 },
  ];

  const leaves = [
    { top: "20%", left: "2%", rotate: 30, delay: 0, duration: 10 },
    { top: "50%", left: "96%", rotate: -20, delay: 2, duration: 12 },
    { top: "75%", left: "1%", rotate: 45, delay: 1, duration: 11 },
    { top: "40%", left: "97%", rotate: -35, delay: 3, duration: 9 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-[2] overflow-hidden" aria-hidden="true">
      {/* Pink dots */}
      {dots.map((dot, i) => (
        <div
          key={`dot-${i}`}
          className="absolute rounded-full"
          style={{
            top: dot.top,
            left: dot.left,
            width: dot.size,
            height: dot.size,
            backgroundColor: i % 3 === 0 ? "var(--pink-light)" : i % 3 === 1 ? "var(--pink)" : "var(--orange-light)",
            opacity: 0.4,
            animation: `pulse-dot ${dot.duration}s ease-in-out ${dot.delay}s infinite`,
          }}
        />
      ))}

      {/* Leaf silhouettes */}
      {leaves.map((leaf, i) => (
        <div
          key={`leaf-${i}`}
          className="absolute"
          style={{
            top: leaf.top,
            left: leaf.left,
            transform: `rotate(${leaf.rotate}deg)`,
            animation: `sway ${leaf.duration}s ease-in-out ${leaf.delay}s infinite`,
            transformOrigin: "bottom center",
          }}
        >
          <svg
            width="14"
            height="28"
            viewBox="0 0 14 28"
            fill="none"
            style={{ opacity: 0.12 }}
          >
            <path
              d="M7 0C7 0 14 10 14 18C14 22.5 11 26 7 28C3 26 0 22.5 0 18C0 10 7 0 7 0Z"
              fill="var(--accent)"
            />
            <line x1="7" y1="4" x2="7" y2="28" stroke="var(--accent)" strokeWidth="0.5" opacity="0.5" />
          </svg>
        </div>
      ))}
    </div>
  );
}
