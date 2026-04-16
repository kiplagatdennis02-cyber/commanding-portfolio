import { motion } from "framer-motion";
import { FadeIn, TypeWriter } from "@/components/Animations";

interface SectionHeaderProps {
  tag: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeader({ tag, title, subtitle, className = "" }: SectionHeaderProps) {
  return (
    <FadeIn className={className}>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-primary/50 font-mono text-xs tracking-widest uppercase">
          &lt;{tag} /&gt;
        </span>
        <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-primary/40 to-transparent" />
        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
      </div>
      <TypeWriter
        text={title}
        speed={65}
        className="text-3xl md:text-5xl font-light tracking-wide text-foreground mb-4 block"
        as="h2"
      />
      {subtitle && (
        <TypeWriter
          text={subtitle}
          speed={35}
          delay={600}
          className="text-muted-foreground text-lg mb-10 max-w-2xl block"
          as="p"
        />
      )}
    </FadeIn>
  );
}

export function TechBadge({ children, variant = "primary" }: { children: React.ReactNode; variant?: "primary" | "accent" | "muted" }) {
  const styles = {
    primary: "bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 hover:border-primary/40 hover:shadow-[0_0_12px_hsl(160_100%_50%/0.2)]",
    accent: "bg-accent/10 text-accent border-accent/20 hover:bg-accent/20 hover:border-accent/40 hover:shadow-[0_0_12px_hsl(270_80%_65%/0.2)]",
    muted: "bg-muted text-muted-foreground border-border hover:bg-muted/80",
  };

  return (
    <motion.span
      whileHover={{ scale: 1.05, y: -2 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-mono border cursor-default transition-all duration-300 ${styles[variant]}`}
    >
      <span className="w-1 h-1 rounded-full bg-current opacity-60" />
      {children}
    </motion.span>
  );
}

export function StatusLine({ label, value, active = false }: { label: string; value: string; active?: boolean }) {
  return (
    <div className="flex items-center gap-3 font-mono text-xs">
      <span className={`w-1.5 h-1.5 rounded-full ${active ? "bg-primary animate-pulse" : "bg-muted-foreground/30"}`} />
      <span className="text-muted-foreground">{label}</span>
      <span className="text-primary/40">→</span>
      <span className="text-foreground">{value}</span>
    </div>
  );
}

export function HUDCorners({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/* Corner brackets */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-primary/40" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-primary/40" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-primary/40" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-primary/40" />
      {children}
    </div>
  );
}
