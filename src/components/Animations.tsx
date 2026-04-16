import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";

export function FadeIn({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SpacedHeading({ text, className = "" }: { text: string; className?: string }) {
  return (
    <h2 className={`text-3xl md:text-5xl font-light tracking-wide ${className}`}>
      {text}
    </h2>
  );
}

export function TypeWriter({
  text,
  speed = 30,
  delay = 0,
  className = "",
  as: Tag = "span",
}: {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  as?: "span" | "p" | "h1" | "h2" | "h3" | "div" | "li";
}) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as any, { once: true, margin: "-10px" });
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const indexRef = useRef<number>(0);

  useEffect(() => {
    if (!isInView || hasTriggered) return;

    indexRef.current = 0;
    lastTimeRef.current = 0;
    setDisplayed("");
    setStarted(false);

    const timer = setTimeout(() => {
      setHasTriggered(true);
      setStarted(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [isInView, hasTriggered, delay]);

  useEffect(() => {
    if (!started) return;

    lastTimeRef.current = 0;

    const step = (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const elapsed = timestamp - lastTimeRef.current;

      if (elapsed >= speed) {
        lastTimeRef.current = timestamp;
        indexRef.current += 1;
        if (indexRef.current <= text.length) {
          setDisplayed(text.slice(0, indexRef.current));
        }
      }

      if (indexRef.current < text.length) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = 0;
    };
  }, [started, text, speed]);

  return (
    <Tag ref={ref as any} className={className}>
      {displayed}
      {started && displayed.length < text.length && (
        <span className="inline-block w-[2px] h-[1em] bg-current align-text-bottom ml-[1px] animate-pulse" />
      )}
    </Tag>
  );
}

export function CyclingTypeWriter({
  texts,
  speed = 70,
  deleteSpeed = 40,
  pauseDuration = 2000,
  className = "",
}: {
  texts: string[];
  speed?: number;
  deleteSpeed?: number;
  pauseDuration?: number;
  className?: string;
}) {
  const [textIndex, setTextIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIndex];

    if (!isDeleting && displayed.length < current.length) {
      const timer = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), speed);
      return () => clearTimeout(timer);
    }

    if (!isDeleting && displayed.length === current.length) {
      const timer = setTimeout(() => setIsDeleting(true), pauseDuration);
      return () => clearTimeout(timer);
    }

    if (isDeleting && displayed.length > 0) {
      const timer = setTimeout(() => setDisplayed(displayed.slice(0, -1)), deleteSpeed);
      return () => clearTimeout(timer);
    }

    if (isDeleting && displayed.length === 0) {
      const timer = setTimeout(() => {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % texts.length);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [displayed, isDeleting, textIndex, texts, speed, deleteSpeed, pauseDuration]);

  return (
    <span className={className}>
      {displayed}
      <span className="inline-block w-[2px] h-[1em] bg-current align-text-bottom ml-[1px] animate-pulse" />
    </span>
  );
}
