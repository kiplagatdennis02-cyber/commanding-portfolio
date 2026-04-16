import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HackerImageLoaderProps {
  src: string;
  alt: string;
  className?: string;
}

const SCAN_LINES = [
  "INITIALIZING SCAN...",
  "LOADING BIOMETRIC DATA...",
  "ANALYZING PROFILE...",
  "DECRYPTING IMAGE BUFFER...",
  "RENDERING VISUAL DATA...",
  "SCAN COMPLETE.",
];

export function HackerImageLoader({ src, alt, className = "" }: HackerImageLoaderProps) {
  const [phase, setPhase] = useState<"scanning" | "revealing" | "done">("scanning");
  const [scanLine, setScanLine] = useState(0);
  const [scanText, setScanText] = useState("");
  const [verifiedText, setVerifiedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const imgRef = useRef<HTMLImageElement>(null);

  // Type out scan lines
  useEffect(() => {
    if (phase !== "scanning") return;

    const currentLine = SCAN_LINES[scanLine];
    if (!currentLine) {
      setPhase("revealing");
      return;
    }

    if (scanText.length < currentLine.length) {
      const timer = setTimeout(() => setScanText(currentLine.slice(0, scanText.length + 1)), 25);
      return () => clearTimeout(timer);
    }

    // Line complete, move to next after pause
    const timer = setTimeout(() => {
      setScanLine((prev) => prev + 1);
      setScanText("");
    }, 300);
    return () => clearTimeout(timer);
  }, [phase, scanLine, scanText]);

  // Revealing phase → done
  useEffect(() => {
    if (phase !== "revealing") return;
    const timer = setTimeout(() => setPhase("done"), 1500);
    return () => clearTimeout(timer);
  }, [phase]);

  // Type "VERIFIED" after done
  useEffect(() => {
    if (phase !== "done") return;
    const target = "VERIFIED";
    if (verifiedText.length < target.length) {
      const timer = setTimeout(() => setVerifiedText(target.slice(0, verifiedText.length + 1)), 80);
      return () => clearTimeout(timer);
    }
  }, [phase, verifiedText]);

  // Blinking cursor
  useEffect(() => {
    const interval = setInterval(() => setShowCursor((p) => !p), 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative overflow-hidden rounded-xl ${className}`}>
      {/* Actual image (always in DOM for loading) */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`w-full max-w-md rounded-xl transition-all duration-1500 ${
          phase === "done" ? "opacity-100 scale-100" : phase === "revealing" ? "opacity-60 scale-[1.02]" : "opacity-0 scale-105"
        }`}
      />

      {/* Green screen overlay */}
      <AnimatePresence>
        {phase !== "done" && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 bg-[hsl(160,20%,4%)] rounded-xl flex flex-col justify-end p-4 font-mono"
          >
            {/* Scanline effect */}
            <div className="absolute inset-0 pointer-events-none" style={{
              background: "repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(160 100% 50% / 0.03) 2px, hsl(160 100% 50% / 0.03) 4px)",
            }} />

            {/* Grid lines */}
            <div className="absolute inset-0 pointer-events-none" style={{
              backgroundImage: "linear-gradient(hsl(160 100% 50% / 0.04) 1px, transparent 1px), linear-gradient(90deg, hsl(160 100% 50% / 0.04) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }} />

            {/* Moving scan bar */}
            {phase === "scanning" && (
              <motion.div
                className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/60 to-transparent"
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
            )}

            {/* Completed lines */}
            <div className="flex-1 flex flex-col justify-start pt-4 gap-1 overflow-hidden">
              {SCAN_LINES.slice(0, scanLine).map((line, i) => (
                <div key={i} className="text-[10px] text-primary/40">
                  <span className="text-primary/20">[{String(i).padStart(2, "0")}] </span>
                  {line}
                </div>
              ))}
              {/* Current line being typed */}
              {phase === "scanning" && scanLine < SCAN_LINES.length && (
                <div className="text-[10px] text-primary/70">
                  <span className="text-primary/30">[{String(scanLine).padStart(2, "0")}] </span>
                  {scanText}
                  <span className={`inline-block w-[5px] h-[10px] bg-primary/70 align-middle ml-px ${showCursor ? "opacity-100" : "opacity-0"}`} />
                </div>
              )}
            </div>

            {/* Bottom status bar */}
            <div className="flex items-center justify-between text-[9px] text-primary/30 border-t border-primary/10 pt-2 mt-2">
              <span>SCAN_PROTOCOL v2.1</span>
              <span className="flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                PROCESSING
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* VERIFIED badge — types in after image loads */}
      {phase === "done" && (
        <div className="absolute bottom-4 right-4 bg-background/80 backdrop-blur-md rounded-lg px-3 py-2 font-mono">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-primary text-xs tracking-widest neon-text">
              {verifiedText}
              {verifiedText.length < 8 && (
                <span className={`inline-block w-[5px] h-[12px] bg-primary align-middle ml-px ${showCursor ? "opacity-100" : "opacity-0"}`} />
              )}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
