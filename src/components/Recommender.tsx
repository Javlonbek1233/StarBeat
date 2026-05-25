import React, { useState } from "react";
import { Sparkles, Brain, Sliders, Play, RotateCcw, AlertTriangle, HelpCircle, Loader } from "lucide-react";
import { RecommendationResult, Track } from "../types";
import { TRACKS } from "../data";

interface RecommenderProps {
  onLoadAndPlayTrack: (track: Track) => void;
  onSetVisualizerPreset: (preset: "matrix" | "plasma" | "neonWave" | "retroBars") => void;
}

export default function Recommender({ onLoadAndPlayTrack, onSetVisualizerPreset }: RecommenderProps) {
  const [mood, setMood] = useState("cyber-hacking orbital deck");
  const [tempo, setTempo] = useState("Medium (110-125 BPM)");
  const [sonicStyle, setSonicStyle] = useState("analogue retrowave sweeps");
  const [duration, setDuration] = useState<number>(3);
  
  const [isLoading, setIsLoading] = useState(false);
  const [statusText, setStatusText] = useState("");
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [warningMsg, setWarningMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);
    setWarningMsg(null);

    // Dynamic loading texts to keep the user engaged during the AI transaction
    const loadingStates = [
      "DECRYPTING NEURAL MOOD PACKAGE...",
      "TUNING LOW-EARTH INTERPOLATING ANTENNAS...",
      "CALIBRATING SYNTH WAVEFORM METRICS...",
      "COORDINATING WITH GEMINI CORES...",
      "SYNCHRONIZING SECURE SPECTRO DATA..."
    ];

    let stateIdx = 0;
    setStatusText(loadingStates[0]);
    const timer = setInterval(() => {
      stateIdx = (stateIdx + 1) % loadingStates.length;
      setStatusText(loadingStates[stateIdx]);
    }, 1800);

    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood, tempo, sonicStyle, duration })
      });

      const data = await response.json();
      clearInterval(timer);

      if (data.recommendation) {
        setResult(data.recommendation);
        if (data.apiKeyMissing) {
          setWarningMsg(data.message);
        }
      } else {
        throw new Error(data.error || "Recommendation transmission failure.");
      }

    } catch (err: any) {
      console.error(err);
      clearInterval(timer);
      setWarningMsg("Cosmic network disruption. Triggered local safe recovery deck track.");
      setResult({
        title: "Chroma Horizon Runner",
        bpm: 110,
        artistName: "Neon Sentinel",
        description: "An analogue outrun wave built with vintage modular arpeggiators. Perfectly matches chilled outrun and hacking speeds.",
        matchScore: 92,
        synthsUsed: ["Roland JP-8000 Mod", "Moog Voyager Core"]
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Maps the AI result to play an appropriate real procedural track in StarBeat
  const handlePlayRecommended = () => {
    if (!result) return;
    const author = result.artistName.toLowerCase();
    
    // Choose the closest available tracks from our procedural database
    let matchingTrack: Track | undefined;
    if (author.includes("aria") || author.includes("9")) {
      matchingTrack = TRACKS.find(t => t.artistId === "a1");
      onSetVisualizerPreset("neonWave");
    } else if (author.includes("sentinel") || author.includes("neon")) {
      matchingTrack = TRACKS.find(t => t.artistId === "a2");
      onSetVisualizerPreset("retroBars");
    } else if (author.includes("void") || author.includes("walker")) {
      matchingTrack = TRACKS.find(t => t.artistId === "a3");
      onSetVisualizerPreset("plasma");
    }

    // Fallback if none matches
    if (!matchingTrack) {
      matchingTrack = TRACKS[Math.floor(Math.random() * TRACKS.length)];
    }

    // Override the track's meta title/artists with the real AI suggestions, making it incredibly unified!
    const loadedTrack: Track = {
      ...matchingTrack,
      title: result.title,
      artistName: result.artistName,
      bpm: result.bpm
    };

    onLoadAndPlayTrack(loadedTrack);
  };

  return (
    <div className="rounded-xl border border-white/5 bg-[#08080a] p-6 shadow-2xl backdrop-blur-sm relative overflow-hidden animate-fade-in">
      {/* Decorative neon corner grid */}
      <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-cyan-400/5 to-transparent pointer-events-none" />

      <div className="mb-6">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-cyan-400" />
          <h2 className="font-display text-xs font-black text-white uppercase tracking-wider block">Quantum AI Vibe Recommender</h2>
        </div>
        <p className="font-sans text-[11px] text-white/50 mt-2 leading-relaxed">
          Enter sensory logs. Our server-side Gemini AI model will intercept and craft a customized holographic synth profile configuration.
        </p>
      </div>

      {!isLoading && !result ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Mood Selector Row */}
          <div className="space-y-1.5">
            <label className="font-mono text-[9px] font-bold text-white/30 uppercase tracking-widest block">
              Sensory Vibe Log / Mind-Deck State
            </label>
            <input
              type="text"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              placeholder="e.g., retro cyber-hacking under rain, cosmic zero-g solar sleep"
              className="w-full rounded-lg bg-[#050507] border border-white/5 text-xs text-white p-3.5 focus:border-cyan-400/30 focus:outline-none placeholder-white/20"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Style preference input */}
            <div className="space-y-1.5">
              <label className="font-mono text-[9px] font-bold text-white/30 uppercase tracking-widest block">
                Target Sonic Waves
              </label>
              <input
                type="text"
                value={sonicStyle}
                onChange={(e) => setSonicStyle(e.target.value)}
                placeholder="e.g., glitchy future bass, vintage Roland sweeps"
                className="w-full rounded-lg bg-[#050507] border border-white/5 text-xs text-white p-3.5 focus:border-cyan-400/30 focus:outline-none placeholder-white/20"
                required
              />
            </div>

            {/* Tempo preference select */}
            <div className="space-y-1.5">
              <label className="font-mono text-[9px] font-bold text-white/30 uppercase tracking-widest block">
                Beats Frequency Limit
              </label>
              <select
                value={tempo}
                onChange={(e) => setTempo(e.target.value)}
                className="w-full rounded-lg bg-[#050507] border border-white/5 text-xs text-white p-3.5 focus:border-cyan-400/30 focus:outline-none font-sans"
              >
                <option value="Low (60-80 BPM)">Low Cyber Ambient (60-80 BPM)</option>
                <option value="Medium (110-125 BPM)">Medium Cyber Retro (110-125 BPM)</option>
                <option value="High (130-155 BPM)">High Hyper Pop Beats (130-155 BPM)</option>
              </select>
            </div>
          </div>

          {/* Duration Selector */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between font-mono text-[9px] font-bold text-white/30 uppercase tracking-widest">
              <span>Holographic Beam Lifetime</span>
              <span className="text-cyan-400">{duration} MINUTES</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={duration}
              onChange={(e) => setDuration(parseInt(e.target.value))}
              className="w-full accent-cyan-400 h-1.5 bg-[#050507] rounded-full cursor-pointer"
            />
          </div>

          {/* Action Trigger */}
          <button
            type="submit"
            className="w-full rounded-lg cursor-pointer bg-white text-[#050507] font-sans font-black text-[10px] uppercase py-3.5 px-6 tracking-widest hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] transition-all hover:scale-[1.01] flex items-center justify-center gap-2 mt-2"
          >
            <Sparkles className="h-4.5 w-4.5 text-[#050507]" />
            SYNCHRONIZE QUANTUM RECOMMENDATION
          </button>
        </form>
      ) : null}

      {/* Loading state rendering screen */}
      {isLoading && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Loader className="h-10 w-10 text-cyan-400 animate-spin mb-4" />
          <h4 className="font-mono text-xs text-cyan-400 font-bold tracking-widest uppercase mb-1">{statusText}</h4>
          <p className="font-sans text-[10px] text-white/40 leading-normal max-w-xs">
            Connecting direct to server gateway modules. Securing credentials ledger.
          </p>
        </div>
      )}

      {/* Result presentation */}
      {result && !isLoading && (
        <div className="space-y-5 animate-[fadeIn_0.4s_ease-out]">
          <div className="border border-white/5 rounded-lg bg-[#050507] p-5 shadow-[inset_0_0_15px_rgba(255,255,255,0.01)] relative overflow-hidden">
            {/* Corner Score Badge */}
            <div className="absolute top-4 right-4 text-right">
              <span className="font-mono text-2xl font-extrabold text-white tracking-tight">
                {result.matchScore}%
              </span>
              <p className="font-mono text-[7px] text-cyan-400 uppercase tracking-wider block font-bold">Quantum Match</p>
            </div>

            <div>
              <span className="font-mono text-[8px] text-cyan-400 bg-cyan-400/5 px-2 py-0.5 rounded border border-cyan-500/10 uppercase tracking-widest font-bold">
                AI Synthesis recommendation
              </span>
              <h3 className="font-display text-base font-black text-white mt-1.5 leading-none pr-16">{result.title}</h3>
              <p className="font-sans text-[10px] text-fuchsia-400 mt-1 uppercase font-bold tracking-wider">Compiled for Artist: {result.artistName} • {result.bpm} BPM</p>
            </div>

            {/* Explanation text block */}
            <p className="font-sans text-xs text-white/60 leading-relaxed my-4 pr-4">{result.description}</p>

            {/* Synthesizer Hardware Chips */}
            <div className="pt-3 border-t border-white/5 flex flex-wrap gap-1.5 items-center">
              <span className="font-mono text-[8px] text-white/30 uppercase tracking-widest mr-1 block font-bold">Hardware spec:</span>
              {result.synthsUsed.map((s) => (
                <span
                  key={s}
                  className="rounded bg-white/5 border border-white/5 px-2 py-0.5 font-mono text-[9px] text-white/60 font-bold"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Missing API key message block */}
          {warningMsg && (
            <div className="rounded-lg bg-amber-500/[0.02] border border-amber-500/20 p-3.5 flex items-start gap-3">
              <AlertTriangle className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-mono text-[8px] font-bold text-amber-400 uppercase tracking-widest">Sandbox Sync Notice</span>
                <p className="font-sans text-[10px] text-white/50 mt-0.5 leading-normal">{warningMsg}</p>
              </div>
            </div>
          )}

          {/* Result Actions */}
          <div className="flex gap-3">
            <button
              onClick={handlePlayRecommended}
              className="flex-1 font-sans text-[10px] font-black uppercase tracking-widest text-[#050507] bg-white hover:bg-white/90 py-3.5 rounded-lg cursor-pointer transition-all flex items-center justify-center gap-2 hover:scale-[1.01] shadow-md"
            >
              <Play className="h-4 w-4 fill-current text-[#050507]" />
              PLAY SYNCHRONIZED WAVE
            </button>
            <button
              onClick={() => setResult(null)}
              className="rounded-lg border border-white/5 bg-[#050507] text-white/40 p-3 hover:text-white hover:border-white/10 transition-colors cursor-pointer"
              title="Query Recommender Again"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
