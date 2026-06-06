/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { ThreeCanvas } from "./components/ThreeCanvas";
import { NarrativeOverlay } from "./components/NarrativeOverlay";
import { audio } from "./utils/audio";
import { Rocket, ShieldAlert, Wifi, Globe, ChevronsDown } from "lucide-react";

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0); // 0 to 7.00
  const [autopilot, setAutopilot] = useState(true);
  const [fps, setFps] = useState(60);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [showIntro, setShowIntro] = useState(true);

  const targetProgressRef = useRef(0);
  const touchStartY = useRef(0);

  // Auto-scroll loop when Autopilot is enabled
  useEffect(() => {
    if (!autopilot || showIntro) return;

    let animFrameId: number;
    const tick = () => {
      targetProgressRef.current += 0.0016; // constant slow speed cruise
      if (targetProgressRef.current > 7.05) {
        targetProgressRef.current = 0; // loops back to beginning infinitely
      }
      setScrollProgress((prev) => {
        const next = prev + (targetProgressRef.current - prev) * 0.045;
        return next;
      });
      animFrameId = requestAnimationFrame(tick);
    };

    animFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrameId);
  }, [autopilot, showIntro]);

  // Handle manual scroll lerping when autopilot is disabled
  useEffect(() => {
    if (autopilot || showIntro) return;

    let animFrameId: number;
    const tick = () => {
      setScrollProgress((prev) => {
        const diff = targetProgressRef.current - prev;
        if (Math.abs(diff) < 0.0001) return targetProgressRef.current;
        return prev + diff * 0.08; // smooth easing
      });
      animFrameId = requestAnimationFrame(tick);
    };

    animFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrameId);
  }, [autopilot, showIntro]);

  // Captures Scroll Wheel, Keyboard, and Swipe Events
  useEffect(() => {
    if (showIntro) return;

    const handleWheel = (e: WheelEvent) => {
      if (autopilot) {
        // Break autopilot on manual wheel scroll to hand over control to the user
        setAutopilot(false);
      }
      // Speed multiplier
      targetProgressRef.current = Math.max(
        0,
        Math.min(7.0, targetProgressRef.current + e.deltaY * 0.0018)
      );
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        setAutopilot(false);
        targetProgressRef.current = Math.min(7.0, targetProgressRef.current + 0.35);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        setAutopilot(false);
        targetProgressRef.current = Math.max(0, targetProgressRef.current - 0.35);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const currentY = e.touches[0].clientY;
      const deltaY = touchStartY.current - currentY;
      touchStartY.current = currentY;

      if (autopilot) setAutopilot(false);

      // Map swipe distance to progression
      targetProgressRef.current = Math.max(
        0,
        Math.min(7.0, targetProgressRef.current + deltaY * 0.006)
      );
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [autopilot, showIntro]);

  const handleEnterSpace = () => {
    // Initialize procedural synthesizer soundscape
    audio.init();
    audio.playPing(880, 0.2);
    setShowIntro(false);
  };

  const handleManualScrollSet = (progress: number) => {
    setAutopilot(false);
    targetProgressRef.current = progress;
  };

  const handleCloseCityAlert = () => {
    setSelectedCity(null);
  };

  return (
    <main className="w-screen h-screen overflow-hidden bg-slate-950 font-sans relative select-none">
      
      {/* 3D WebGL Canvas Layer */}
      <section className="absolute inset-0 z-0">
        <ThreeCanvas
          scrollProgress={scrollProgress}
          onNodeClick={(name) => setSelectedCity(name)}
          onFpsUpdate={(v) => setFps(v)}
        />
      </section>

      {/* Cinematic HUD Overlay Panel */}
      {!showIntro && (
        <section className="absolute inset-0 z-10 pointer-events-none">
          <NarrativeOverlay
            scrollProgress={scrollProgress}
            onScrollSet={handleManualScrollSet}
            autopilot={autopilot}
            onAutopilotToggle={() => setAutopilot(!autopilot)}
            fps={fps}
            selectedCity={selectedCity}
            onCloseCityAlert={handleCloseCityAlert}
          />
        </section>
      )}

      {/* --- AWWWARDS LEVEL LUXURY INTRO SPLASH --- */}
      {showIntro && (
        <section
          id="splash-loading-screen"
          className="absolute inset-0 z-50 bg-slate-950/95 flex flex-col justify-between items-center p-8 md:p-12 text-center select-none backdrop-blur-lg border border-cyan-500/10 animate-in fade-in duration-700"
        >
          {/* Top grid decoration */}
          <div className="w-full flex items-center justify-between border-b border-zinc-800/60 pb-4">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="font-mono text-xs tracking-widest text-zinc-400">G.TRANS COMMUNICATIONS GLOBAL</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-xs text-emerald-400">
              <Wifi className="w-4 h-4" /> SECURE LINK INITIALIZED
            </div>
          </div>

          {/* Main Launch Card */}
          <div className="max-w-xl flex flex-col items-center gap-6 my-auto">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-cyan-400 text-xs tracking-[0.4em] uppercase font-bold animate-pulse">SI OF THE DAY CANDIDATE EXP</span>
              <h1 className="text-white font-mono font-black text-5xl md:text-6xl tracking-[0.1em] mt-2 select-none leading-none">
                G.trans<span className="text-cyan-400">.</span>
              </h1>
              <p className="font-mono text-[11px] tracking-[0.25em] text-zinc-500 mt-1 uppercase">UNIVERSAL COMMUNICATION WEB</p>
            </div>

            <p className="text-sm md:text-base text-zinc-400 leading-relaxed max-w-md">
              Step into a living, conscious 3D scrollytelling workspace mapping neural human nets, planetary grids, and interstellar communications pipelines. 
            </p>

            <button
              onClick={handleEnterSpace}
              id="splash-enter-btn"
              className="group pointer-events-auto flex items-center gap-3 px-8 py-4 bg-cyan-500 text-slate-950 font-mono font-black text-xs tracking-[0.2em] rounded-full shadow-lg shadow-cyan-500/20 hover:scale-105 hover:bg-cyan-400 active:scale-95 transition-all duration-300 pointer-events-auto"
            >
              <Rocket className="w-4 h-4" /> ENTER DEEP SPACE MATRIX
            </button>
            
            <div className="flex flex-col gap-1 items-center mt-2">
              <ChevronsDown className="w-5 h-5 text-zinc-650 animate-bounce" />
              <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">Procedural synths trigger on activation</span>
            </div>
          </div>

          {/* Footer credentials */}
          <footer className="w-full flex flex-col md:flex-row items-center justify-between border-t border-zinc-800/60 pt-4 font-mono text-[10px] text-zinc-500 gap-2">
            <div className="flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5" /> HTML5 WebGL / GPU Particles Ecosystem
            </div>
            <div>CONNECTING EVERY MIND • CONNECTING EVERY WORLD</div>
            <div>EST. 2026 G.TRANS INC.</div>
          </footer>
        </section>
      )}
    </main>
  );
}
