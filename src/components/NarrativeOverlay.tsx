/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { SceneMilestone, LiveLog } from "../types";
import { audio } from "../utils/audio";
import { Volume2, VolumeX, Compass, Eye, Cpu, Radio, Network } from "lucide-react";

interface NarrativeOverlayProps {
  scrollProgress: number;
  onScrollSet: (progress: number) => void;
  autopilot: boolean;
  onAutopilotToggle: () => void;
  fps: number;
  selectedCity: string | null;
  onCloseCityAlert: () => void;
}

const MILESTONES: SceneMilestone[] = [
  {
    id: 1,
    title: "FIRST HUMAN CONNECTIONS",
    subtitle: "Synaptic Human Interfaces",
    description: "G.trans activates localized translation beacons in deep space. Glowing human nodes cluster as multilingual streams flow along connection vectors, forming the initial bonds of understanding.",
    scaleLabel: "LOCAL MATRIX SITE",
    nodesCount: "28 Nodes Engaged",
    linkIntegrity: "Sync Phase: 99.82%",
  },
  {
    id: 2,
    title: "EXPANDING HUMAN NETWORK",
    subtitle: "Neural Comm Tunnels",
    description: "Thousands of users connect as network pathways multiply exponentially. Dive straight into a densely packed, rotating cyber tunnel, witnessing communication transform into a living, organic lattice.",
    scaleLabel: "METROPOLITAN HUB",
    nodesCount: "1,200 Nodes Engaged",
    linkIntegrity: "Throughput: 1.8 TB/s",
  },
  {
    id: 3,
    title: "GLOBAL COMMUNICATION MATRIX",
    subtitle: "Trans-Planetary Grid Lock",
    description: "The digital Earth lights up as major hub cities connect. High-power quadratic 3D data arcs link New York, Tokyo, Dubai, London, and Singapore, routing thoughts across oceans instantaneously.",
    scaleLabel: "CONTINENTAL SYNAPSE",
    nodesCount: "8 Mega Hubs Synced",
    linkIntegrity: "Route Coverage: 99.98%",
  },
  {
    id: 4,
    title: "PLANETARY EXPANSION",
    subtitle: "Celestial Broadcast Highways",
    description: "Communication expands beyond boundaries. Earth establishes high-coherence laser lines linking other planets inside the solar system, routing active translation packets to Mars, Venus, and Jupiter.",
    scaleLabel: "INTERPLANETARY COHORT",
    nodesCount: "7 Celestial Sites",
    linkIntegrity: "Beam Divergence: 0.04%",
  },
  {
    id: 5,
    title: "GALACTIC NETWORK",
    subtitle: "Cosmic Warp Bridges",
    description: "Zooming out, the entire solar system is compressed into a singular node. Giant light-year communication highways connect the Milky Way to Andromeda, shifting languages into pure cosmic energy.",
    scaleLabel: "GALACTIC MATRIX",
    nodesCount: "2 Spiral Galaxies",
    linkIntegrity: "Interstellar Loss: 0.00%",
  },
  {
    id: 6,
    title: "UNIVERSAL COMMUNICATION",
    subtitle: "Cosmic Neural Organism",
    description: "Every galactic coordinate is tied together into an infinite dimensional spiderweb. Trillions of links sync simultaneously. We find ourselves inside a living, conscious universe of unified understanding.",
    scaleLabel: "INFINITE DATA CLOUD",
    nodesCount: "Trillions of Paths Active",
    linkIntegrity: "Lattice Lock: 100.0%",
  },
  {
    id: 7,
    title: "G.TRANS ASCENSION",
    subtitle: "The Singularity Reached",
    description: "The camera accelerates back through the dimensional pathways which compress and collapse into a singular entity. Earth returns to center stage, enveloped in a giant glowing celestial Torus ring.",
    scaleLabel: "UNIVERSAL NUCLEUS",
    nodesCount: "Singularity Formed",
    linkIntegrity: "Convergence Index: MAX",
  },
];

const LOG_TEMPLATES = [
  { f: "Tokyo", t: "London", text: "相互理解は平和を生み出します。", trans: "Mutual understanding breeds harmony.", lf: "JA", lt: "EN" },
  { f: "Paris", t: "New York", text: "La connexion transcende l'espace.", trans: "Connection transcends space.", lf: "FR", lt: "EN" },
  { f: "Dubai", t: "Sydney", text: "تواصل العقول يبني غداً أفضل.", trans: "Connecting minds builds a better tomorrow.", lf: "AR", lt: "EN" },
  { f: "Berlin", t: "Singapore", text: "Wir sprechen eine gemeinsame Sprache.", trans: "We speak a shared language.", lf: "DE", lt: "EN" },
  { f: "New York", t: "Tokyo", text: "Bringing galaxies closer together.", trans: "銀河をより近くに引き寄せる。", lf: "EN", lt: "JA" },
  { f: "Sydney", t: "Paris", text: "Love and language are universal.", trans: "愛と言語は普遍的です。", lf: "EN", lt: "JA" },
];

export const NarrativeOverlay: React.FC<NarrativeOverlayProps> = ({
  scrollProgress,
  onScrollSet,
  autopilot,
  onAutopilotToggle,
  fps,
  selectedCity,
  onCloseCityAlert,
}) => {
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [logs, setLogs] = useState<LiveLog[]>([]);

  // Smooth local index matching
  const activeIndex = Math.max(0, Math.min(6, Math.floor(scrollProgress)));
  const currentMilestone = MILESTONES[activeIndex];
  const percentCompleted = Math.min(100, Math.round((scrollProgress / 7) * 100));

  // Audio initialize click handler
  const handleToggleAudio = () => {
    if (!audio.getIsInitialized()) {
      audio.init();
      audio.playPing(880, 0.2);
      setAudioEnabled(true);
    } else {
      const state = audio.getMutedState();
      audio.setMute(!state);
      setAudioEnabled(state);
      if (state) audio.playPing(660, 0.1);
    }
  };

  // Generate real-time translation logs procedurally
  useEffect(() => {
    const interval = setInterval(() => {
      const template = LOG_TEMPLATES[Math.floor(Math.random() * LOG_TEMPLATES.length)];
      const id = Math.random().toString(36).substr(2, 9);
      const timestamp = new Date().toLocaleTimeString();

      const newLog: LiveLog = {
        id,
        timestamp,
        source: template.f,
        destination: template.t,
        originalText: template.text,
        translatedText: template.trans,
        languageFrom: template.lf,
        languageTo: template.lt,
      };

      setLogs((prev) => [newLog, ...prev.slice(0, 5)]);

      // Soft sound trigger for new logs if audio is enabled
      if (Math.random() > 0.45 && audio.getIsInitialized() && !audio.getMutedState()) {
        audio.playPing(1046 + Math.random() * 200, 0.02);
      }
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div id="narrative-hud-overlay" className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-6 md:p-8 select-none font-sans text-slate-100">
      
      {/* --- HEADER TELEMETRY --- */}
      <header className="w-full flex items-start justify-between pointer-events-auto">
        {/* Logo and Status */}
        <div className="flex flex-col gap-1 items-start">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
            <h1 className="font-mono text-xl tracking-[0.25em] font-black text-white">G.trans</h1>
            <span className="font-mono text-xs opacity-70 border border-cyan-500/30 px-2 py-0.5 rounded text-cyan-400">UNIVERSE v4.0</span>
          </div>
          <p className="font-mono text-[9px] tracking-[0.1em] opacity-40">COSMIC TRANSLATION PROTOCOL ACTIVE</p>
        </div>

        {/* HUD Utilities */}
        <div className="flex items-center gap-4 bg-slate-950/45 md:p-1.5 p-1 border border-white/5 backdrop-blur-md rounded-lg">
          {/* Sound Synthesizer */}
          <button
            onClick={handleToggleAudio}
            id="hud-mute-btn"
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md font-mono text-[11px] font-bold tracking-wider transition-all duration-300 ${
              audioEnabled
                ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/10"
                : "bg-slate-900/80 text-cyan-400 hover:bg-slate-800"
            }`}
          >
            {audioEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            {audioEnabled ? "AUDIO ONLINE" : "ENABLE SYNTH"}
          </button>

          {/* Autopilot Controller */}
          <button
            onClick={onAutopilotToggle}
            id="hud-autopilot-btn"
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md font-mono text-[11px] font-bold tracking-wider transition-all duration-300 ${
              autopilot
                ? "bg-purple-500 text-slate-100 shadow-md shadow-purple-500/10"
                : "bg-slate-900/80 text-purple-400 hover:bg-slate-800"
            }`}
          >
            <Compass className={`w-3.5 h-3.5 ${autopilot ? "animate-spin" : ""}`} style={{ animationDuration: "12s" }} />
            {autopilot ? "AUTOPILOT: ON" : "MANUAL CRUISE"}
          </button>

          {/* Latency and FPS */}
          <div className="hidden sm:flex flex-col text-[10px] text-zinc-400 tracking-wider font-mono text-right border-l border-zinc-700/50 pl-4 py-0.5 pr-2">
            <div>CORE CLOCK: 5.4 GHz</div>
            <div>RENDER CAP: {fps} FPS</div>
          </div>
        </div>
      </header>

      {/* --- MIDDLE COLUMN SIDEWAYS SHIFT --- */}
      <div className="flex-1 flex justify-between items-center my-4 pointer-events-none">
        
        {/* --- LEFT NAVIGATION RAIL --- */}
        <nav id="hud-navigation-rail" className="flex flex-col gap-4 pointer-events-auto bg-slate-950/30 backdrop-blur-sm p-4 rounded-xl border border-white/5">
          {MILESTONES.map((mile, i) => {
            const isCompleted = scrollProgress >= i;
            const isActive = activeIndex === i;
            return (
              <button
                key={mile.id}
                onClick={() => {
                  onScrollSet(i);
                  audio.playPing(440 + i * 80, 0.08);
                }}
                className="group relative flex items-center justify-start gap-4 transition-all"
              >
                {/* Dot */}
                <div
                  className={`relative w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${
                    isActive
                      ? "border-cyan-400 bg-cyan-400/20 scale-125"
                      : isCompleted
                      ? "border-cyan-500 bg-cyan-500"
                      : "border-slate-700 hover:border-slate-500"
                  }`}
                >
                  {isActive && <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" />}
                </div>

                {/* Hover Slide out Label */}
                <div className="hidden lg:flex flex-col items-start opacity-35 group-hover:opacity-100 transition-opacity duration-300 select-none">
                  <span className="font-mono text-[9px] tracking-widest text-cyan-400">STAGE 0{mile.id}</span>
                  <span className="font-mono text-[10px] tracking-wide text-white leading-none whitespace-nowrap">{mile.title}</span>
                </div>
              </button>
            );
          })}
        </nav>

        {/* --- SCENE MILESTONE DISPLAY HUD --- */}
        <div id="hud-milestone-drawer" className="hidden md:flex flex-col gap-6 w-96 self-end pointer-events-auto bg-slate-950/50 border border-cyan-500/20 backdrop-blur-md p-6 rounded-2xl relative shadow-2xl shadow-cyan-950/20 max-h-[80vh] overflow-y-auto">
          {/* HUD Tech Corner Elements */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-cyan-400" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-cyan-400" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-cyan-400" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-cyan-400" />

          {/* Phase Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 font-mono text-[11px] text-zinc-400">
            <span className="flex items-center gap-1.5 italic text-cyan-400 animate-pulse">
              <Radio className="w-3.5 h-3.5 text-cyan-400" /> ACTIVE BROADCAST PROTOCOL
            </span>
            <span>PHASE 0{currentMilestone.id} / 07</span>
          </div>

          {/* Main Title */}
          <div className="flex flex-col">
            <span className="font-mono text-[10px] text-cyan-400 tracking-[0.2em] font-black">{currentMilestone.scaleLabel}</span>
            <h2 className="text-xl font-bold tracking-tight text-white leading-tight mt-1">{currentMilestone.title}</h2>
            <p className="font-mono text-zinc-400 text-xs mt-0.5 italic">{currentMilestone.subtitle}</p>
          </div>

          {/* Specs Telemetry */}
          <div className="grid grid-cols-2 gap-3 bg-slate-900/60 p-3 rounded-lg border border-white/5 font-mono text-[10px]">
            <div className="flex flex-col gap-0.5">
              <span className="text-zinc-500 text-[9px] tracking-wider uppercase">COSMIC HUB INDEX</span>
              <span className="text-cyan-400 font-bold flex items-center gap-1">
                <Network className="w-3 h-3" /> {currentMilestone.nodesCount}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-zinc-500 text-[9px] tracking-wider uppercase">HARMONY INTEGRITY</span>
              <span className="text-cyan-300 font-bold flex items-center gap-1">
                <Cpu className="w-3 h-3" /> {currentMilestone.linkIntegrity}
              </span>
            </div>
          </div>

          {/* Narrative Text */}
          <p className="text-[13px] leading-relaxed text-zinc-300">
            {currentMilestone.description}
          </p>

          {/* Custom Action Trigger Indicators */}
          {scrollProgress < 1.0 && (
            <div className="text-[11px] font-mono p-2 bg-slate-900/40 border border-slate-800 rounded flex gap-2 items-center text-zinc-400">
              <Eye className="w-3.5 h-3.5 text-cyan-400 animate-bounce" />
              <span>Scroll down or toggle Auto-pilot to accelerate travel.</span>
            </div>
          )}

          {activeIndex === 2 && (
            <div className="text-[11px] font-mono p-2 bg-cyan-950/20 border border-cyan-500/20 rounded flex gap-2 items-center text-cyan-400 animate-pulse">
              <Compass className="w-3.5 h-3.5 text-cyan-400" />
              <span>Interactive Nodes: Click any glowing city hub to pulse translate notes.</span>
            </div>
          )}
        </div>
      </div>

      {/* --- FOOTER: REAL-TIME TRANSLATION STREAM LOGS --- */}
      <footer className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 items-end mt-4">
        {/* Progress percent readouts */}
        <div className="flex flex-col gap-2 pointer-events-auto bg-slate-950/40 p-4 border border-white/5 rounded-xl backdrop-blur-sm max-w-xs">
          <div className="flex justify-between font-mono text-[10px] text-zinc-400 tracking-wider">
            <span>UNIVERSAL CONNECTION SYNC Progress</span>
            <span className="text-cyan-400">{percentCompleted}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-300"
              style={{ width: `${percentCompleted}%` }}
            />
          </div>
        </div>

        {/* Live Translation Stream Feed */}
        <div id="hud-live-translation-feed" className="md:col-span-2 flex flex-col gap-2 pointer-events-auto bg-slate-950/50 backdrop-blur-md p-4 rounded-xl border border-white/5 max-h-[148px] overflow-hidden relative">
          <div className="flex justify-between items-center border-b border-slate-900 pb-1 font-mono text-[9px] text-zinc-400">
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              G.TRANS LIVE MULTILINGUAL ROUTER STREAM
            </span>
            <span>DATA FEED ACTIVE</span>
          </div>

          <div id="feed-scroller-log" className="flex flex-col gap-1.5 overflow-hidden text-[11px] font-mono">
            {logs.length === 0 ? (
              <div className="text-[11px] text-zinc-500 italic py-2">Syncing channels, waiting for galactic translation packets...</div>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-1 gap-1 text-slate-300 hover:text-white transition-colors">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-zinc-600 text-[10px]">{log.timestamp}</span>
                    <span className="text-violet-400 font-bold">[{log.source} ({log.languageFrom})]</span>
                    <span className="text-zinc-500">→</span>
                    <span className="text-cyan-400 font-bold">[{log.destination} ({log.languageTo})]</span>
                    <span className="text-white italic">"{log.originalText}"</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-green-400 font-semibold md:text-right pr-1">
                    <span className="text-slate-600 font-extrabold text-[9px] border border-slate-700 px-1 py-0.2 rounded">TRANS</span>
                    <span>"{log.translatedText}"</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </footer>

      {/* --- SELECTED CITY RETRO OVERLAY POPUP --- */}
      {selectedCity && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto bg-slate-950/95 border-2 border-cyan-400/70 p-6 rounded-2xl w-80 text-center shadow-2xl shadow-cyan-900/50 backdrop-blur-xl animate-in fade-in zoom-in duration-300">
          <div className="absolute top-0 right-0 p-2">
            <button
              onClick={onCloseCityAlert}
              className="font-mono text-zinc-500 hover:text-white pr-2 pt-1 font-bold text-xs"
            >
              ✕
            </button>
          </div>
          <div className="w-12 h-12 rounded-full border border-cyan-400 flex items-center justify-center mx-auto mb-3 bg-cyan-400/10">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          </div>
          <h3 className="text-cyan-400 font-mono text-xs tracking-widest uppercase">NODE LINK ESTABLISHED</h3>
          <h4 className="text-xl font-bold tracking-wide text-white mt-1">{selectedCity} HUB</h4>
          <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
            Bi-directional connection aligned successfully. Translation packets routed with latency of &lt;1.2ms. Universal core syncing synchronized.
          </p>
          <div className="mt-4 flex gap-2">
            <button
              onClick={onCloseCityAlert}
              className="w-full py-1.5 bg-cyan-500 text-slate-950 font-mono font-bold text-xs rounded-lg hover:bg-cyan-400 transition-colors"
            >
              DISMISS SYNC ALERT
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
