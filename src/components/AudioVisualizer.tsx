import { useEffect, useRef, useState } from "react";
import { Sparkles, BarChart2, Cpu, Eye, Radio } from "lucide-react";

interface AudioVisualizerProps {
  analyser: AnalyserNode | null;
  preset: "matrix" | "plasma" | "neonWave" | "retroBars";
}

export default function AudioVisualizer({ analyser, preset }: AudioVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const [activePreset, setActivePreset] = useState<typeof preset>(preset);

  useEffect(() => {
    setActivePreset(preset);
  }, [preset]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Handle responsive sizing using ResizeObserver
    const handleResize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight || 240;
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }
    handleResize();

    // Setup visualizer data array
    const dataArray = new Uint8Array(64);
    let mockPhase = 0;

    const render = () => {
      animationFrameRef.current = requestAnimationFrame(render);

      const width = canvas.width;
      const height = canvas.height;

      // Clear with slight alpha to create a motion blur/ghosting tail effect
      ctx.fillStyle = "rgba(9, 9, 11, 0.18)";
      ctx.fillRect(0, 0, width, height);

      // Get real or mock data
      if (analyser) {
        analyser.getByteFrequencyData(dataArray);
      } else {
        // Generate gorgeous simulated cyber waves when paused
        mockPhase += 0.05;
        for (let i = 0; i < dataArray.length; i++) {
          const noise = Math.sin(mockPhase + i * 0.15) * 40 + Math.cos(mockPhase * 0.7 + i * 0.4) * 20;
          dataArray[i] = Math.max(10, Math.min(255, 80 + noise + Math.sin(mockPhase * 2.5) * 15));
        }
      }

      // ─── RENDERING SCHEMES BASED ON PRESETS ───
      switch (activePreset) {
        case "neonWave": {
          // Double neon bezier wave oscilloscope
          ctx.lineWidth = 3;
          
          // Primary Wave: Neon Cyan
          ctx.strokeStyle = "rgba(0, 240, 255, 0.85)";
          ctx.shadowBlur = 12;
          ctx.shadowColor = "#00f0ff";
          ctx.beginPath();
          
          let sliceWidth = width / 16;
          ctx.moveTo(0, height / 2);

          for (let i = 0; i < 16; i++) {
            const index = Math.floor((i / 16) * dataArray.length);
            const amplitude = (dataArray[index] / 255) * (height * 0.4);
            const x = i * sliceWidth;
            const y = (height / 2) + (i % 2 === 0 ? amplitude : -amplitude);
            
            if (i === 0) {
              ctx.moveTo(x, y);
            } else {
              const prevX = (i - 1) * sliceWidth;
              const prevIndex = Math.floor(((i - 1) / 16) * dataArray.length);
              const prevAmp = (dataArray[prevIndex] / 255) * (height * 0.4);
              const prevY = (height / 2) + ((i - 1) % 2 === 0 ? prevAmp : -prevAmp);
              
              const cpX1 = prevX + sliceWidth / 2;
              const cpY1 = prevY;
              const cpX2 = prevX + sliceWidth / 2;
              const cpY2 = y;
              ctx.bezierCurveTo(cpX1, cpY1, cpX2, cpY2, x, y);
            }
          }
          ctx.stroke();

          // Secondary Wave: Neon Magenta
          ctx.strokeStyle = "rgba(255, 0, 127, 0.65)";
          ctx.shadowColor = "#ff007f";
          ctx.beginPath();
          ctx.moveTo(0, height / 2);
          for (let i = 0; i < 16; i++) {
            const index = Math.floor(((15 - i) / 16) * dataArray.length);
            const amplitude = (dataArray[index] / 255) * (height * 0.35);
            const x = i * sliceWidth;
            const y = (height / 2) + (i % 2 === 1 ? amplitude : -amplitude);
            
            if (i === 0) {
              ctx.moveTo(x, y);
            } else {
              const prevX = (i - 1) * sliceWidth;
              const prevIndex = Math.floor(((16 - i) / 16) * dataArray.length);
              const prevAmp = (dataArray[prevIndex] / 255) * (height * 0.35);
              const prevY = (height / 2) + ((i - 1) % 2 === 1 ? prevAmp : -prevAmp);
              
              const cpX1 = prevX + sliceWidth / 2;
              const cpY1 = prevY;
              const cpX2 = prevX + sliceWidth / 2;
              const cpY2 = y;
              ctx.bezierCurveTo(cpX1, cpY1, cpX2, cpY2, x, y);
            }
          }
          ctx.stroke();

          // Reset shadow properties for performance
          ctx.shadowBlur = 0;
          break;
        }

        case "retroBars": {
          // Classic equalizer bars with glows
          const barCount = 20;
          const barWidth = (width / barCount) - 4;
          const capHeight = 2;
          const caps: number[] = new Array(barCount).fill(0);

          for (let i = 0; i < barCount; i++) {
            const dataIndex = Math.floor((i / barCount) * dataArray.length);
            const normalizedVal = dataArray[dataIndex] / 255;
            const barHeight = normalizedVal * (height * 0.8) + 5;

            // Draw glowing bar (gradients Cyan to Purple)
            const grad = ctx.createLinearGradient(0, height, 0, height - barHeight);
            grad.addColorStop(0, "rgba(0, 240, 255, 0.4)");
            grad.addColorStop(0.5, "rgba(168, 85, 247, 0.7)");
            grad.addColorStop(1, "rgba(236, 72, 153, 0.95)");

            ctx.fillStyle = grad;
            ctx.fillRect(i * (barWidth + 4) + 2, height - barHeight, barWidth, barHeight);

            // Draw vintage neon segment dividers
            ctx.strokeStyle = "rgba(9, 9, 11, 0.35)";
            ctx.lineWidth = 1.5;
            for (let j = height; j > height - barHeight; j -= 5) {
              ctx.beginPath();
              ctx.moveTo(i * (barWidth + 4) + 2, j);
              ctx.lineTo(i * (barWidth + 4) + 2 + barWidth, j);
              ctx.stroke();
            }
          }
          break;
        }

        case "matrix": {
          // Streaming binary rain lines responding to frequency
          ctx.fillStyle = "rgba(0, 240, 255, 0.8)";
          ctx.font = "10px monospace";
          
          const columns = Math.floor(width / 16);
          for (let i = 0; i < columns; i++) {
            const index = Math.floor((i % 16) / 16 * dataArray.length);
            const numVal = dataArray[index];
            const activeHeight = (numVal / 255) * height;

            if (Math.random() > 0.45) {
              const activeCount = Math.floor(activeHeight / 12);
              for (let j = 0; j < activeCount; j++) {
                const char = Math.random() > 0.5 ? "1" : "0";
                const textY = height - (j * 14);
                
                // Color fading towards top
                const alpha = Math.max(0.1, 1 - (j / activeCount));
                ctx.fillStyle = `rgba(0, 240, 255, ${alpha})`;
                ctx.fillText(char, i * 16 + 4, textY);
              }
            }
          }
          break;
        }

        case "plasma": {
          // Holographic swirling energy waves
          const pointsCount = 6;
          const center = { x: width / 2, y: height / 2 };
          const baseRadius = Math.min(width, height) * 0.22;

          // Background glowing ring
          ctx.beginPath();
          ctx.arc(center.x, center.y, baseRadius, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(168, 85, 247, 0.15)";
          ctx.lineWidth = 2;
          ctx.stroke();

          // Connect stars with energetic web lines
          ctx.beginPath();
          for (let i = 0; i < pointsCount; i++) {
            const dataIndex = Math.floor((i / pointsCount) * dataArray.length);
            const valScale = 1 + (dataArray[dataIndex] / 255) * 0.65;
            const angle = (i / pointsCount) * Math.PI * 2 + mockPhase * 0.2;
            const x = center.x + Math.cos(angle) * (baseRadius * valScale);
            const y = center.y + Math.sin(angle) * (baseRadius * valScale);

            if (i === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }

            // Outer glowing particles
            ctx.fillStyle = i % 2 === 0 ? "rgba(0, 240, 255, 0.9)" : "rgba(236, 72, 153, 0.9)";
            ctx.beginPath();
            ctx.arc(x, y, 4 + valScale * 2, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.closePath();
          ctx.strokeStyle = "rgba(0, 240, 255, 0.45)";
          ctx.lineWidth = 1.5;
          ctx.stroke();
          break;
        }
      }
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      resizeObserver.disconnect();
    };
  }, [analyser, activePreset]);

  return (
    <div className="relative h-60 w-full overflow-hidden rounded-xl border border-white/5 bg-[#08080a] shadow-[inset_0_0_20px_rgba(255,255,255,0.01)] p-0.5 animate-fade-in">
      {/* Corner UI aesthetics */}
      <div className="absolute top-3 left-4 flex items-center gap-2 z-10 pointer-events-none">
        <Radio className="h-4 w-4 text-cyan-400 animate-pulse" />
        <span className="font-mono text-[9px] font-bold text-cyan-400 uppercase tracking-widest bg-cyan-400/5 px-2 py-0.5 rounded border border-cyan-500/10">
          FREQUENCY OSCILLOSCOPE PANEL
        </span>
      </div>

      <div className="absolute top-3 right-4 flex items-center gap-1 z-20 bg-[#050507]/90 px-1.5 py-1 rounded-md border border-white/5">
        <button
          onClick={() => setActivePreset("neonWave")}
          className={`px-2.5 py-0.5 rounded text-[8.5px] font-mono tracking-wider transition-all cursor-pointer ${
            activePreset === "neonWave"
              ? "bg-white text-black font-black"
              : "text-white/40 hover:text-white"
          }`}
          title="Neon Bezier Phase"
        >
          WAVE
        </button>
        <button
          onClick={() => setActivePreset("retroBars")}
          className={`px-2.5 py-0.5 rounded text-[8.5px] font-mono tracking-wider transition-all cursor-pointer ${
            activePreset === "retroBars"
              ? "bg-white text-black font-black"
              : "text-white/40 hover:text-white"
          }`}
          title="Digital Equalizer segment"
        >
          BARS
        </button>
        <button
          onClick={() => setActivePreset("plasma")}
          className={`px-2.5 py-0.5 rounded text-[8.5px] font-mono tracking-wider transition-all cursor-pointer ${
            activePreset === "plasma"
              ? "bg-white text-black font-black"
              : "text-white/40 hover:text-white"
          }`}
          title="Holographic Plasma Node"
        >
          PLASMA
        </button>
        <button
          onClick={() => setActivePreset("matrix")}
          className={`px-2.5 py-0.5 rounded text-[8.5px] font-mono tracking-wider transition-all cursor-pointer ${
            activePreset === "matrix"
              ? "bg-white text-black font-black"
              : "text-white/40 hover:text-white"
          }`}
          title="Binary Waterfall Matrix"
        >
          MATRIX
        </button>
      </div>

      <canvas ref={canvasRef} className="h-full w-full block rounded-xl bg-transparent" />
      
      {/* Absolute Bottom HUD metadata line */}
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between pointer-events-none font-mono text-[8px] text-white/20">
        <span>MODE: REAL-TIME {analyser ? "AUDIO_INPUT_LINKED" : "SYNTH_LOOP_AESTHETIC"}</span>
        <span>NODE: VIRTUAL_SPECTRO_DOME_CH1</span>
      </div>
    </div>
  );
}
