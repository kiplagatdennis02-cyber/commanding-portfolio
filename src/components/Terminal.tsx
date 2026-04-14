import React, { useState, useRef, useEffect, useCallback } from "react";
import { processCommand } from "@/lib/commandProcessor";
import { TerminalOutput } from "@/components/TerminalOutput";

const COMMANDS = [
  "help", "about", "resume", "projects", "presentations",
  "gallery", "skills", "experience", "education", "contact",
  "clear", "theme", "sound", "whoami",
];

const WELCOME = [
  "",
  "  ██████╗ ███████╗███╗   ██╗██╗███████╗",
  "  ██╔══██╗██╔════╝████╗  ██║██║██╔════╝",
  "  ██║  ██║█████╗  ██╔██╗ ██║██║███████╗",
  "  ██║  ██║██╔══╝  ██║╚██╗██║██║╚════██║",
  "  ██████╔╝███████╗██║ ╚████║██║███████║",
  "  ╚═════╝ ╚══════╝╚═╝  ╚═══╝╚═╝╚══════╝",
  "",
  '  Software Developer | Kenya',
  "",
  '  Type "help" to see available commands.',
  "",
];

interface OutputLine {
  id: number;
  type: "input" | "output" | "component";
  content: string;
  component?: React.ReactNode;
}

let lineId = 0;

export const Terminal: React.FC = () => {
  const [lines, setLines] = useState<OutputLine[]>(
    WELCOME.map((l) => ({ id: lineId++, type: "output" as const, content: l }))
  );
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [suggestion, setSuggestion] = useState("");
  const [isLight, setIsLight] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [galleryPreview, setGalleryPreview] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const audioCtx = useRef<AudioContext | null>(null);

  const scrollToBottom = useCallback(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(scrollToBottom, [lines, scrollToBottom]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const playKeySound = useCallback(() => {
    if (!soundOn) return;
    if (!audioCtx.current) audioCtx.current = new AudioContext();
    const ctx = audioCtx.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 800 + Math.random() * 400;
    osc.type = "square";
    gain.gain.value = 0.02;
    osc.start();
    osc.stop(ctx.currentTime + 0.03);
  }, [soundOn]);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInput(val);
    playKeySound();
    if (val.length > 0) {
      const match = COMMANDS.find((c) => c.startsWith(val.toLowerCase()) && c !== val.toLowerCase());
      setSuggestion(match || "");
    } else {
      setSuggestion("");
    }
    setHistoryIdx(-1);
  };

  const submit = async (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    setHistory((h) => [trimmed, ...h]);
    setHistoryIdx(-1);
    setInput("");
    setSuggestion("");

    const inputLine: OutputLine = { id: lineId++, type: "input", content: trimmed };
    setLines((l) => [...l, inputLine]);

    if (trimmed.toLowerCase() === "clear") {
      setLines([]);
      return;
    }

    if (trimmed.toLowerCase().startsWith("theme")) {
      const arg = trimmed.split(" ")[1]?.toLowerCase();
      if (arg === "light") {
        setIsLight(true);
        document.documentElement.classList.add("light-theme");
        setLines((l) => [...l, { id: lineId++, type: "output", content: "  Switched to light theme." }]);
      } else if (arg === "dark") {
        setIsLight(false);
        document.documentElement.classList.remove("light-theme");
        setLines((l) => [...l, { id: lineId++, type: "output", content: "  Switched to dark theme." }]);
      } else {
        setLines((l) => [...l, { id: lineId++, type: "output", content: '  Usage: theme light | theme dark' }]);
      }
      return;
    }

    if (trimmed.toLowerCase() === "sound") {
      setSoundOn((s) => {
        const next = !s;
        setLines((l) => [...l, { id: lineId++, type: "output", content: `  Sound ${next ? "ON" : "OFF"}` }]);
        return next;
      });
      return;
    }

    // Fake loading for some commands
    const heavyCommands = ["resume", "projects", "experience", "gallery", "presentations"];
    if (heavyCommands.includes(trimmed.toLowerCase())) {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 600));
      setLoading(false);
    }

    const result = processCommand(trimmed, setGalleryPreview);
    if (result.component) {
      setLines((l) => [...l, { id: lineId++, type: "component", content: "", component: result.component }]);
    } else if (result.lines) {
      const newLines = result.lines.map((c) => ({ id: lineId++, type: "output" as const, content: c }));
      setLines((l) => [...l, ...newLines]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      submit(input);
    } else if (e.key === "Tab") {
      e.preventDefault();
      if (suggestion) setInput(suggestion);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const next = Math.min(historyIdx + 1, history.length - 1);
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx > 0) {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      } else {
        setHistoryIdx(-1);
        setInput("");
      }
    }
  };

  return (
    <>
      <div
        className="min-h-screen bg-background p-3 md:p-6 font-mono text-sm md:text-base scanline cursor-text"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Title bar */}
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-4 px-2">
            <span className="w-3 h-3 rounded-full bg-[hsl(0,90%,55%)]" />
            <span className="w-3 h-3 rounded-full bg-[hsl(45,100%,55%)]" />
            <span className="w-3 h-3 rounded-full bg-[hsl(120,70%,45%)]" />
            <span className="ml-4 terminal-dim text-xs">denis@portfolio — bash</span>
            <span className="ml-auto terminal-dim text-xs flex items-center gap-2">
              {soundOn && <span title="Sound on">🔊</span>}
              {isLight ? "☀️" : "🌙"}
            </span>
          </div>

          {/* Output */}
          <div className="space-y-0">
            {lines.map((line) => (
              <div key={line.id} className="animate-fade-in">
                {line.type === "input" ? (
                  <div className="flex gap-2 flex-wrap">
                    <span className="terminal-cyan font-semibold shrink-0">dennis@portfolio</span>
                    <span className="terminal-white shrink-0">:</span>
                    <span className="terminal-blue shrink-0">~</span>
                    <span className="terminal-white shrink-0">$</span>
                    <span className="text-foreground">{line.content}</span>
                  </div>
                ) : line.type === "component" ? (
                  <div className="my-2">{line.component}</div>
                ) : (
                  <TerminalOutput content={line.content} />
                )}
              </div>
            ))}

            {/* Loading */}
            {loading && (
              <div className="flex items-center gap-2 text-foreground animate-fade-in">
                <span className="terminal-yellow">⠋</span>
                <span className="terminal-dim">Loading...</span>
              </div>
            )}

            {/* Input */}
            {!loading && (
              <div className="flex gap-2 items-center flex-wrap">
                <span className="terminal-cyan font-semibold shrink-0">dennis@portfolio</span>
                <span className="terminal-white shrink-0">:</span>
                <span className="terminal-blue shrink-0">~</span>
                <span className="terminal-white shrink-0">$</span>
                <div className="relative flex-1 min-w-[120px]">
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={handleInput}
                    onKeyDown={handleKeyDown}
                    className="w-full bg-transparent outline-none text-foreground caret-transparent"
                    autoFocus
                    spellCheck={false}
                    autoComplete="off"
                    autoCapitalize="off"
                    aria-label="Terminal input"
                  />
                  {/* Cursor overlay */}
                  <span className="absolute top-0 left-0 pointer-events-none whitespace-pre text-foreground">
                    {input}
                    <span className="cursor-blink bg-foreground text-background">&nbsp;</span>
                  </span>
                  {/* Suggestion */}
                  {suggestion && input && (
                    <span className="absolute top-0 left-0 pointer-events-none whitespace-pre terminal-dim">
                      {input}
                      <span className="opacity-40">{suggestion.slice(input.length)}</span>
                      <span className="text-xs ml-2 opacity-30">[TAB]</span>
                    </span>
                  )}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </div>
      </div>

      {/* Gallery preview modal */}
      {galleryPreview && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setGalleryPreview(null)}
        >
          <img
            src={galleryPreview}
            alt="Preview"
            className="max-w-full max-h-[90vh] rounded-lg object-contain"
          />
          <span className="absolute top-4 right-6 text-white text-2xl">✕</span>
        </div>
      )}
    </>
  );
};
