import React, { useState, useEffect, useRef, MutableRefObject } from "react";
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Disc, Radio, Sliders } from "lucide-react";
import { Track } from "../types";

interface CustomPlayerProps {
  currentTrack: Track;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  analyserRef: MutableRefObject<AnalyserNode | null>;
  audioContextRef: MutableRefObject<AudioContext | null>;
}

export default function CustomPlayer({
  currentTrack,
  onNextTrack,
  onPrevTrack,
  isPlaying,
  setIsPlaying,
  analyserRef,
  audioContextRef
}: CustomPlayerProps) {
  const [volume, setVolume] = useState<number>(0.6);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [durationSec, setDurationSec] = useState<number>(135); // 2:15 default
  const [currentTimeStr, setCurrentTimeStr] = useState<string>("0:00");

  const gainNodeRef = useRef<GainNode | null>(null);
  const sequencerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const sequencerTickRef = useRef<number>(0);
  const schedulerTimerRef = useRef<any>(null);

  // Parse track duration "M:SS" into seconds
  useEffect(() => {
    const parts = currentTrack.duration.split(":");
    if (parts.length === 2) {
      const sec = parseInt(parts[0]) * 60 + parseInt(parts[1]);
      setDurationSec(sec);
    }
    setProgress(0);
    setCurrentTimeStr("0:00");
  }, [currentTrack]);

  // Audio Context & Output Node Setup
  const initAudio = () => {
    if (!audioContextRef.current) {
      // @ts-ignore
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContextClass();
      audioContextRef.current = ctx;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyserRef.current = analyser;

      const gainNode = ctx.createGain();
      gainNode.gain.value = volume;
      gainNodeRef.current = gainNode;

      // Connect: Synth nodes -> GAIN -> ANALYSER -> AUDIO DESTINATION
      gainNode.connect(analyser);
      analyser.connect(ctx.destination);
    }

    if (audioContextRef.current.state === "suspended") {
      audioContextRef.current.resume();
    }
  };

  // Adjust volume
  useEffect(() => {
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Handle Play/Pause Sequencer Ticks
  useEffect(() => {
    if (isPlaying) {
      initAudio();
      startSynthSequencer();
    } else {
      stopSynthSequencer();
    }
    return () => {
      stopSynthSequencer();
    };
  }, [isPlaying, currentTrack]);

  // Update Progress Tracker
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            // Song finished, auto trigger Next Track
            setTimeout(() => onNextTrack(), 500);
            return 100;
          }
          const nextVal = prev + (100 / durationSec);
          
          // Calculate human readable time
          const currentSecFloat = (nextVal / 100) * durationSec;
          const mins = Math.floor(currentSecFloat / 60);
          const secs = Math.floor(currentSecFloat % 60);
          setCurrentTimeStr(`${mins}:${secs < 10 ? "0" : ""}${secs}`);
          
          return nextVal;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, durationSec]);

  // PROCEDURAL CYBER AUDIO SYNTHESIZER
  // Depending on track.style, this synthesizer schedules synth sounds dynamically
  const startSynthSequencer = () => {
    stopSynthSequencer();
    if (!audioContextRef.current) return;

    sequencerTickRef.current = 0;
    const bpm = currentTrack.bpm;
    const stepTimeMs = (60 / bpm) * 1000 / 2; // eighth notes

    const runTicket = () => {
      playSynthTick();
      sequencerTickRef.current = (sequencerTickRef.current + 1) % 16;
      schedulerTimerRef.current = setTimeout(runTicket, stepTimeMs);
    };

    schedulerTimerRef.current = setTimeout(runTicket, 50);
  };

  const stopSynthSequencer = () => {
    if (schedulerTimerRef.current) {
      clearTimeout(schedulerTimerRef.current);
      schedulerTimerRef.current = null;
    }
  };

  // Synthesize custom synth notes, drums or drones based on styles
  const playSynthTick = () => {
    const ctx = audioContextRef.current;
    if (!ctx || !gainNodeRef.current || ctx.state === "suspended") return;

    const style = currentTrack.style;
    const tick = sequencerTickRef.current;
    const now = ctx.currentTime;

    // Standard synthesizer voices helper
    const triggerOscillator = (
      reqFreq: number,
      type: OscillatorType,
      duration: number,
      volumeScale: number = 0.5,
      filterMod: boolean = false
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(reqFreq, now);

      gain.gain.setValueAtTime(volumeScale * 0.15, now);
      // Exponential envelope reduction
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      if (filterMod) {
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(200, now);
        filter.frequency.exponentialRampToValueAtTime(1600, now + duration * 0.5);
        
        osc.connect(filter);
        filter.connect(gain);
      } else {
        osc.connect(gain);
      }

      gain.connect(gainNodeRef.current!);
      osc.start(now);
      osc.stop(now + duration + 0.1);
    };

    // Procedural drum sounds to add beat rhythm
    const triggerKick = (gainScale: number = 0.25) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(0.01, now + 0.2);
      
      gain.gain.setValueAtTime(gainScale * 0.6, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      
      osc.connect(gain);
      gain.connect(gainNodeRef.current!);
      osc.start(now);
      osc.stop(now + 0.3);
    };

    const triggerHihat = () => {
      // Noise hi-hat simulation
      const bufferSize = ctx.sampleRate * 0.04;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noiseNode = ctx.createBufferSource();
      noiseNode.buffer = buffer;
      
      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.setValueAtTime(8000, now);
      
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      
      noiseNode.connect(filter);
      filter.connect(gain);
      gain.connect(gainNodeRef.current!);
      noiseNode.start(now);
      noiseNode.stop(now + 0.05);
    };

    // ─── SEQUENCER SOUND RECIPES PER GENRE ───
    switch (style) {
      case "cyberpunk": {
        // Fast driving tempo (128 BPM). Kick on quarters, fast hard arpeggiator notes
        if (tick % 4 === 0) triggerKick(0.35);
        if (tick % 2 === 1) triggerHihat();
        
        // Cyber arpeggiator (Db2 minor scale)
        const scale = [69.30, 82.41, 92.50, 110.00, 123.47]; // Db2, E2, Gb2, A2, B2
        const freq = scale[tick % scale.length];
        // Trigger a gritty saw note
        if (tick % 2 === 0) {
          triggerOscillator(freq, "sawtooth", 0.18, 0.4, true);
        }
        break;
      }
      
      case "synthwave": {
        // Neon analog outrun bassline (110 BPM). Classic eight-note pulsing bass line
        if (tick % 4 === 0) triggerKick(0.4);
        if (tick % 4 === 2) {
          // Snare-like noise sweep
          triggerHihat();
        }
        
        // Bass pulses on 8th notes (retro octaves on C)
        const isOctave = tick % 2 === 0;
        const bassFreq = isOctave ? 65.41 : 130.81; // C2 and C3
        triggerOscillator(bassFreq, "square", 0.15, 0.25, true);
        
        // Intermittent sparkling melody
        if (tick === 3 || tick === 9) {
          triggerOscillator(392.00, "sawtooth", 0.4, 0.15); // G4
        } else if (tick === 6 || tick === 12) {
          triggerOscillator(440.00, "sawtooth", 0.3, 0.15); // A4
        }
        break;
      }
      
      case "hyperpop": {
        // High-octane glides and sharp chirping (140 BPM)
        if (tick % 4 === 0) triggerKick(0.45);
        if (tick % 2 === 1) triggerHihat();
        
        // Crystal chirps
        if (tick % 4 === 1 || tick % 4 === 3) {
          const chirpScale = [880.00, 987.77, 1046.50, 1318.51]; // A5, B5, C6, E6
          const f = chirpScale[(tick + 3) % chirpScale.length];
          triggerOscillator(f, "sine", 0.08, 0.3);
        }
        
        // Metallic clink line
        if (tick % 8 === 4) {
          triggerOscillator(2093.00, "triangle", 0.1, 0.15); // C7 metallic hit
        }
        break;
      }
      
      case "vaporwave": {
        // Relaxed, slow retro chords (115 BPM slow sweep)
        if (tick % 8 === 0) triggerKick(0.25);
        if (tick % 4 === 2) triggerHihat();
        
        // Soft sine wave chord root progression
        const chordRoots = [110.00, 110.00, 130.81, 146.83]; // A2, A2, C3, D3
        const root = chordRoots[Math.floor(tick / 4) % chordRoots.length];
        
        // Layer fundamental with its major third back-channel
        triggerOscillator(root, "triangle", 1.2, 0.2);
        triggerOscillator(root * 1.5, "sine", 0.8, 0.15);
        break;
      }

      case "ambient": {
        // Slow space drift drones (80 BPM). Almost no drums, long spacey waves
        if (tick === 0) {
          // Tiny heartbeat low synth kick
          triggerKick(0.08);
        }
        
        // Drift oscillators (extremely low frequency notes forming orbital chords)
        if (tick === 0 || tick === 8) {
          const droneFreqs = [73.42, 87.31, 110.00, 146.83]; // D2, F2, A2, D3
          const draftF = droneFreqs[Math.floor(Math.random() * droneFreqs.length)];
          triggerOscillator(draftF, "sine", 2.2, 0.25);
          triggerOscillator(draftF * 1.01, "sine", 2.0, 0.15); // slightly detuned for deep chorus effect
        }
        break;
      }
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="border-t border-cyan-500/20 bg-zinc-950/95 py-4 px-6 shadow-[0_-10px_30px_rgba(0,240,255,0.06)] backdrop-blur-md relative z-40">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        
        {/* Track info */}
        <div className="flex w-full items-center gap-4 sm:w-auto">
          <div className="relative group">
            <img
              src={currentTrack.coverUrl}
              alt={currentTrack.albumTitle}
              className={`h-14 w-14 rounded-md object-cover border border-cyan-500/30 shadow-[0_0_10px_rgba(0,240,255,0.15)] ${
                isPlaying ? "animate-[spin_12s_linear_infinite]" : ""
              }`}
            />
            <div className={`absolute inset-0 bg-cyan-500/10 rounded-md mix-blend-color ${isPlaying ? "block" : "hidden"}`} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-sans text-sm font-semibold tracking-tight text-white">{currentTrack.title}</h4>
              <span className="rounded bg-cyan-900/40 px-1.5 py-0.5 font-mono text-[9px] font-medium text-cyan-400 uppercase tracking-widest border border-cyan-500/25">
                {currentTrack.style}
              </span>
            </div>
            <p className="font-sans text-xs text-zinc-400 mt-0.5">{currentTrack.artistName} • {currentTrack.albumTitle}</p>
          </div>
        </div>

        {/* Player controls */}
        <div className="flex flex-1 flex-col items-center max-w-md w-full sm:w-auto">
          <div className="flex items-center gap-6">
            <button
              onClick={onPrevTrack}
              className="group rounded-full p-2 text-zinc-400 transition-all hover:text-cyan-400 hover:scale-115 active:scale-95"
              title="Previous Node"
            >
              <SkipBack className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center justify-center h-11 w-11 rounded-full bg-cyan-500 text-zinc-950 font-black transition-all hover:bg-cyan-400 hover:shadow-[0_0_15px_rgba(0,240,255,0.6)] hover:scale-105 active:scale-90"
              title={isPlaying ? "Pause Generator" : "Engage Procedural Playback"}
            >
              {isPlaying ? <Pause className="h-5 w-5 fill-current text-zinc-950" /> : <Play className="h-5 w-5 fill-current text-zinc-950 ml-0.5" />}
            </button>
            <button
              onClick={onNextTrack}
              className="group rounded-full p-2 text-zinc-400 transition-all hover:text-cyan-400 hover:scale-115 active:scale-95"
              title="Next Node"
            >
              <SkipForward className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-2.5 flex w-full items-center gap-3">
            <span className="font-mono text-[10px] text-zinc-500 w-8 text-right">{currentTimeStr}</span>
            <div className="h-1.5 flex-1 rounded-full bg-zinc-800 relative select-none">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 shadow-[0_0_8px_rgba(0,240,255,0.4)] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
              <div 
                className="absolute top-1/2 -mt-1 h-3.5 w-3.5 rounded-full border-2 border-cyan-400 bg-zinc-950 -ml-1.5 shadow-[0_0_5px_rgba(0,240,255,0.7)]"
                style={{ left: `${progress}%` }}
              />
            </div>
            <span className="font-mono text-[10px] text-zinc-500 w-8">{currentTrack.duration}</span>
          </div>
        </div>

        {/* Volume & Details */}
        <div className="flex items-center gap-4 w-full justify-between sm:w-auto">
          <div className="flex items-center gap-1.5 rounded-full bg-zinc-900/60 px-3 py-1.5 border border-zinc-800 font-mono text-[10px] text-cyan-400">
            <Sliders className="h-3 w-3" />
            <span>{currentTrack.bpm} BPM</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleMute}
              className="text-zinc-400 hover:text-cyan-400 transition-colors duration-150"
            >
              {isMuted ? <VolumeX className="h-5 w-5 text-pink-500" /> : <Volume2 className="h-5 w-5" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                setVolume(val);
                setIsMuted(false);
              }}
              className="w-20 accent-cyan-400 h-1 rounded-full bg-zinc-800 cursor-pointer"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
