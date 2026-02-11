import { useState, useCallback, useRef } from "react";
import FloatingHearts from "@/components/FloatingHearts";
import HeartRain from "@/components/HeartRain";
import { supabase } from "@/integrations/supabase/client";

const Index = () => {
  const [accepted, setAccepted] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [hasMovedOnce, setHasMovedOnce] = useState(false);
  const [noCaught, setNoCaught] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const moveNoButton = useCallback(() => {
    if (!noButtonRef.current) return;

    // On first move, capture current position
    if (!hasMovedOnce) {
      const rect = noButtonRef.current.getBoundingClientRect();
      setNoPos({
        x: rect.left,
        y: rect.top,
      });
      setHasMovedOnce(true);
      
      // Use setTimeout to ensure the position is set before moving
      setTimeout(() => {
        const pad = 100;
        const btnW = noButtonRef.current?.offsetWidth ?? 100;
        const btnH = noButtonRef.current?.offsetHeight ?? 50;
        const maxX = window.innerWidth - btnW - pad;
        const maxY = window.innerHeight - btnH - pad;
        setNoPos({
          x: pad / 2 + Math.random() * maxX,
          y: pad / 2 + Math.random() * maxY,
        });
      }, 0);
    } else {
      // Subsequent moves
      const pad = 100;
      const btnW = noButtonRef.current?.offsetWidth ?? 100;
      const btnH = noButtonRef.current?.offsetHeight ?? 50;
      const maxX = window.innerWidth - btnW - pad;
      const maxY = window.innerHeight - btnH - pad;
      setNoPos({
        x: pad / 2 + Math.random() * maxX,
        y: pad / 2 + Math.random() * maxY,
      });
    }
  }, [hasMovedOnce]);

  const submitAnswer = async (answer: string) => {
    try {
      await supabase.from("valentine_responses").insert({ answer });
    } catch (e) {
      console.error("Failed to save response", e);
    }
  };

  const handleYes = () => {
    submitAnswer("yes");
    setAccepted(true);
  };

  const handleNoCaught = () => {
    setNoCaught(true);
    submitAnswer("no_then_yes");
    setTimeout(() => {
      setAccepted(true);
    }, 1200);
  };

  if (accepted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background relative overflow-hidden">
        <HeartRain />
        <div className="z-20 text-center animate-[scale-in_0.5s_ease-out] px-4">
          <p className="text-5xl sm:text-7xl mb-6">💖</p>
          <h1 className="text-3xl sm:text-5xl font-bold text-foreground mb-4">
            Yay! I knew you'd say yes!
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground">
            Happy Valentine's Day 💕
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background relative overflow-hidden">
      <FloatingHearts />

      <div className="z-10 text-center px-4">
        <p className="text-5xl sm:text-6xl mb-4 animate-pulse-soft">💌</p>
        <h1 className="text-3xl sm:text-5xl font-bold text-foreground mb-10">
          Will you be my Valentine?
        </h1>

        <div className="flex gap-6 justify-center items-center flex-wrap">
          <button
            onClick={handleYes}
            className="px-8 py-4 rounded-full text-lg sm:text-xl font-semibold bg-accent text-accent-foreground shadow-lg hover:scale-110 active:scale-95 transition-transform duration-200"
          >
            Yes 💚
          </button>

          <button
            ref={noButtonRef}
            onMouseEnter={moveNoButton}
            onTouchStart={moveNoButton}
            onClick={handleNoCaught}
            className={`px-8 py-4 rounded-full text-lg sm:text-xl font-semibold shadow-lg hover:scale-110 active:scale-95 z-30 transition-all duration-500 ease-out ${
              hasMovedOnce ? "fixed" : ""
            }`}
            style={
              hasMovedOnce
                ? {
                    top: noPos.y,
                    left: noPos.x,
                    backgroundColor: noCaught ? "hsl(var(--accent))" : "hsl(var(--destructive))",
                    color: noCaught ? "hsl(var(--accent-foreground))" : "hsl(var(--destructive-foreground))",
                  }
                : {
                    backgroundColor: "hsl(var(--destructive))",
                    color: "hsl(var(--destructive-foreground))",
                  }
            }
          >
            {noCaught ? "Yes 💚" : "No ❤️‍🩹"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Index;