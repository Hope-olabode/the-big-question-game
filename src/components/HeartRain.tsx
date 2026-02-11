import { useMemo } from "react";

const EMOJIS = ["💖", "💗", "💕", "❤️", "💘", "🩷"];

const HeartRain = () => {
  const hearts = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 16 + Math.random() * 24,
        duration: 2 + Math.random() * 3,
        delay: Math.random() * 2,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-10">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute top-0 animate-heart-rain select-none"
          style={{
            left: `${h.left}%`,
            fontSize: h.size,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
};

export default HeartRain;
