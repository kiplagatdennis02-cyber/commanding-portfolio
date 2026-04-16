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
  about: {
    output: ["→ Navigating to About section..."],
    scrollTo: "about",
  },
  projects: {
    output: ["→ Navigating to Projects section..."],
    scrollTo: "projects",
  },
  skills: {
    output: ["→ Scrolling to Technical Expertise..."],
    scrollTo: "skills",
  },
  experience: {
    output: ["→ Navigating to Experience section..."],
    scrollTo: "experience",
  },
  gallery: {
    output: ["→ Navigating to Gallery section..."],
    scrollTo: "gallery",
  },
  contact: {
    output: ["→ Navigating to Contact section..."],
    scrollTo: "contact",
  },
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

    const newLines: Line[] = [
      ...lines,
      { type: "input", text: trimmed },
    ];

    if (trimmed === "clear") {
      setLines([{ type: "output", text: 'Terminal cleared. Type "help" for commands.' }]);
      setInput("");
      setSuggestion("");
      return;
    }

    const cmd = COMMANDS[trimmed];
    if (cmd) {
      cmd.output.forEach((line) => {
        newLines.push({ type: "output", text: line });
      });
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
      const match = SUGGESTIONS.find(
        (s) => s.startsWith(val.toLowerCase()) && s !== val.toLowerCase()
      );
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
      <div className="rounded-xl border border-[hsl(120,60%,40%)]/40 bg-black/60 backdrop-blur-md shadow-[0_0_30px_rgba(0,255,65,0.12)] overflow-hidden">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-[hsl(120,60%,8%)] border-b border-[hsl(120,60%,40%)]/20">
          <span className="w-2.5 h-2.5 rounded-full bg-[hsl(0,80%,55%)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[hsl(45,90%,55%)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[hsl(120,70%,45%)]" />
          <span className="ml-3 text-[hsl(120,60%,55%)] text-[10px] font-mono tracking-wider opacity-70">
            navigate@portfolio — bash
          </span>
        </div>

        {/* Output area */}
        <div
          ref={scrollRef}
          className="px-4 py-3 max-h-44 overflow-y-auto font-mono text-xs leading-relaxed scrollbar-thin"
        >
          {lines.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap">
              {line.type === "input" ? (
                <span>
                  <span className="text-[hsl(120,70%,55%)]">❯ </span>
                  <span className="text-[hsl(120,80%,75%)]">{line.text}</span>
                </span>
              ) : (
                <span className="text-[hsl(120,50%,65%)]">{line.text}</span>
              )}
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-t border-[hsl(120,60%,40%)]/15 bg-black/40">
          <span className="text-[hsl(120,70%,55%)] text-xs font-mono">❯</span>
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
              placeholder=""
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
            />
            {/* Visible text + blinking cursor */}
            <span className="absolute top-0 left-0 pointer-events-none text-xs font-mono whitespace-pre">
              <span className="text-[hsl(120,80%,75%)]">{input}</span>
              <span className="inline-block w-[6px] h-[14px] bg-[hsl(120,70%,55%)] align-middle animate-[blink_1s_step-end_infinite]" />
            </span>
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
            />
            {suggestion && input && (
              <span className="absolute top-0 left-0 pointer-events-none text-xs font-mono">
                <span className="invisible">{input}</span>
                <span className="text-[hsl(120,40%,35%)]">{suggestion.slice(input.length)}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
