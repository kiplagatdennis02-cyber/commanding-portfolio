import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

const COMMANDS: Record<string, { output: string[]; scrollTo?: string }> = {
  help: {
    output: [
      "Available commands:",
      "",
      "  about        → Who I am",
      "  projects     → Things I've built",
      "  skills       → Tech stack",
      "  experience   → Work history",
      "  gallery      → Photo gallery",
      "  contact      → Get in touch",
      "  clear        → Clear terminal",
    ],
  },
  about: { output: ["→ Navigating to About section..."], scrollTo: "about" },
  projects: { output: ["→ Navigating to Projects section..."], scrollTo: "projects" },
  skills: { output: ["→ Scrolling to Technical Expertise..."], scrollTo: "skills" },
  experience: { output: ["→ Navigating to Experience section..."], scrollTo: "experience" },
  gallery: { output: ["→ Navigating to Gallery section..."], scrollTo: "gallery" },
  contact: { output: ["→ Navigating to Contact section..."], scrollTo: "contact" },
  whoami: {
    output: [
      "Denis Kiptoo Kiplagat",
      "Full Stack Developer | Software Engineer",
      "Eldoret, Kenya 🇰🇪",
    ],
  },
};

const SUGGESTIONS = Object.keys(COMMANDS);

interface Line {
  type: "input" | "output";
  text: string;
}

export const HeroTerminal = () => {
  const [lines, setLines] = useState<Line[]>([
    { type: "output", text: 'Welcome! Type "help" to get started.' },
  ]);
  const [input, setInput] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const handleSubmit = () => {
    const trimmed = input.trim().toLowerCase();
    if (!trimmed) return;

    const newLines: Line[] = [...lines, { type: "input", text: trimmed }];

    if (trimmed === "clear") {
      setLines([{ type: "output", text: 'Terminal cleared. Type "help" for commands.' }]);
      setInput("");
      setSuggestion("");
      return;
    }

    const cmd = COMMANDS[trimmed];
    if (cmd) {
      cmd.output.forEach((line) => newLines.push({ type: "output", text: line }));
      if (cmd.scrollTo) {
        setTimeout(() => {
          document.getElementById(cmd.scrollTo!)?.scrollIntoView({ behavior: "smooth" });
        }, 400);
      }
    } else {
      newLines.push({ type: "output", text: `Command not found: ${trimmed}` });
      newLines.push({ type: "output", text: 'Type "help" for available commands.' });
    }

    setLines(newLines);
    setInput("");
    setSuggestion("");
  };

  const handleChange = (val: string) => {
    setInput(val);
    if (val.length > 0) {
      const match = SUGGESTIONS.find((s) => s.startsWith(val.toLowerCase()) && s !== val.toLowerCase());
      setSuggestion(match || "");
    } else {
      setSuggestion("");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 2 }}
      className="w-full max-w-md mt-8"
      onClick={(e) => {
        e.stopPropagation();
        inputRef.current?.focus();
      }}
    >
      <div className="rounded-xl border border-primary/30 bg-background/80 backdrop-blur-xl neon-glow overflow-hidden">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-primary/5 border-b border-primary/20">
          <span className="w-2.5 h-2.5 rounded-full bg-destructive" />
          <span className="w-2.5 h-2.5 rounded-full bg-[hsl(45,90%,55%)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-primary" />
          <span className="ml-3 text-primary/60 text-[10px] font-mono tracking-wider">
            navigate@portfolio — bash
          </span>
        </div>

        {/* Output area */}
        <div ref={scrollRef} className="px-4 py-3 max-h-44 overflow-y-auto font-mono text-xs leading-relaxed">
          {lines.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap">
              {line.type === "input" ? (
                <span>
                  <span className="text-primary">❯ </span>
                  <span className="text-primary/80">{line.text}</span>
                </span>
              ) : (
                <span className="text-muted-foreground">{line.text}</span>
              )}
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-t border-primary/15 bg-primary/[0.02]">
          <span className="text-primary text-xs font-mono">❯</span>
          <div className="relative flex-1">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => handleChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSubmit();
                if (e.key === "Tab") {
                  e.preventDefault();
                  if (suggestion) setInput(suggestion);
                }
              }}
              className="w-full bg-transparent outline-none text-transparent font-mono text-xs caret-transparent"
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
            />
            <span className="absolute top-0 left-0 pointer-events-none text-xs font-mono whitespace-pre">
              <span className="text-primary">{input}</span>
              <span className="inline-block w-[6px] h-[14px] bg-primary align-middle animate-[blink_1s_step-end_infinite]" />
            </span>
            {suggestion && input && (
              <span className="absolute top-0 left-0 pointer-events-none text-xs font-mono">
                <span className="invisible">{input}</span>
                <span className="text-primary/25">{suggestion.slice(input.length)}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
