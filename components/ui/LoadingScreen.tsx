
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    // Preserve original scroll settings
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;

    // Prevent background scrolling during loading
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const duration = 2100;
    const start = performance.now();

    let rafId = 0;
    let exitTimer: number | undefined;

    const restoreScroll = () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
    };

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);

      // Smooth exponential progress
      const eased =
        p === 1 ? 1 : 1 - Math.pow(2, -10 * p);

      const nextProgress = Math.round(eased * 100);

      setProgress(nextProgress);

      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);

        // Brief pause before cinematic exit
        exitTimer = window.setTimeout(() => {
          setIsLoading(false);
          restoreScroll();
        }, 450);
      }
    };

    rafId = requestAnimationFrame(tick);

    // Complete cleanup
    return () => {
      cancelAnimationFrame(rafId);

      if (exitTimer !== undefined) {
        window.clearTimeout(exitTimer);
      }

      restoreScroll();
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <div
          role="status"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[9999] flex select-none pointer-events-auto font-sans antialiased"
        >
          {/* Cinematic Emerald Shutters */}
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 1 }}
              exit={{ scaleY: 0 }}
              transition={{
                duration: 1.0,
                ease: [0.76, 0, 0.24, 1],
                delay: i * 0.07,
              }}
              style={{ transformOrigin: "top" }}
              aria-hidden="true"
              className="flex-1 bg-[#00221c] border-r border-emerald-500/[0.12] last:border-none relative"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/[0.03] via-transparent to-emerald-500/[0.04] pointer-events-none" />
            </motion.div>
          ))}

          {/* Foreground Typographic Overlay */}
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 p-8 md:p-14 flex flex-col justify-between text-white pointer-events-none"
          >
            {/* Top Bar */}
            <div className="flex justify-between items-center text-xs tracking-wider uppercase font-display-hero">
              <motion.div
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.1,
                }}
                className="flex items-center gap-2"
              >
                <span className="font-display-hero text-sm sm:text-base font-extrabold tracking-wider text-white">
                  SAMEER
                </span>

                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.1,
                }}
                className="flex items-center gap-2"
              >
                <span className="font-bold text-emerald-400 text-xs sm:text-sm">
                  2026
                </span>

                <span className="text-emerald-600 font-bold">
                  •
                </span>

                <span className="font-semibold text-emerald-300/70 text-[11px] sm:text-xs tracking-widest">
                  DIGITAL CRAFT
                </span>
              </motion.div>
            </div>

            {/* Animated Percentage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.05,
              }}
              className="flex items-center justify-center relative my-auto select-none"
            >
              {/* Ambient Emerald Glow */}
              <div className="absolute w-[40vw] h-[40vw] bg-emerald-500/15 rounded-full blur-[90px]" />

              <span
                aria-hidden="true"
                className="font-display-hero text-[24vw] md:text-[18vw] font-black tracking-tight leading-none relative bg-gradient-to-b from-white via-emerald-100 to-emerald-400 bg-clip-text text-transparent"
                style={{
                  WebkitTextStroke:
                    "2.5px rgba(16, 185, 129, 0.9)",
                  filter:
                    "drop-shadow(0 0 35px rgba(16, 185, 129, 0.45))",
                }}
              >
                {progress}
              </span>
            </motion.div>

            {/* Bottom Label */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.25,
              }}
              className="flex items-center justify-center gap-3 text-xs sm:text-sm font-display-hero font-bold tracking-[0.2em] uppercase text-emerald-300/80"
            >
              <span className="w-8 h-[1px] bg-emerald-500/40" />

              <span>FULL STACK DEVELOPER</span>

              <span className="w-8 h-[1px] bg-emerald-500/40" />
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
