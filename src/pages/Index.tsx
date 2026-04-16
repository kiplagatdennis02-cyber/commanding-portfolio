import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import portfolioImg from "@/assets/portfolio.jpeg";
import gallery1 from "@/assets/gallery/1.jpeg";
import gallery2 from "@/assets/gallery/2.jpeg";
import gallery3 from "@/assets/gallery/3.jpeg";
import gallery4 from "@/assets/gallery/4.jpeg";
import gallery5 from "@/assets/gallery/5.jpeg";
import gallery6 from "@/assets/gallery/6.jpeg";
import { FadeIn, TypeWriter, CyclingTypeWriter } from "@/components/Animations";
import { HeroTerminal } from "@/components/HeroTerminal";
import { CyberpunkBackground } from "@/components/CyberpunkBackground";
import { SectionHeader, TechBadge, StatusLine, HUDCorners } from "@/components/TechUI";

const NAV_ITEMS = ["Home", "About", "Projects", "Experience", "Gallery", "Contact"];
const SIDE_IMAGES = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6];

const TECH_ROLES = [
  "{ developer }",
  "< founder />",
  "fn innovator()",
  "// mentor",
  "$ architect",
  "=> engineer",
  "{ developer }",
  "< founder />",
  "fn innovator()",
  "// mentor",
  "$ architect",
  "=> engineer",
];

const Index = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [sideIndex, setSideIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<string | null>("FarmerLink");
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSideIndex((prev) => (prev + 1) % SIDE_IMAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setUptime((p) => p + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenu(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const formatUptime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="bg-background text-foreground grid-bg relative">
      <CyberpunkBackground />
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 -right-32 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />
      </div>

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-xl border-b neon-border">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="font-bold text-lg tracking-tight font-mono">
              <span className="text-primary">deniskiptookiplagat</span>
              <span className="text-muted-foreground">@</span>
              <span className="text-foreground">portfolio</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item, i) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="group text-sm text-muted-foreground hover:text-primary px-3 py-2 rounded-lg hover:bg-primary/5 transition-all duration-300 font-mono"
              >
                <span className="text-primary/30 group-hover:text-primary/60 mr-1">{String(i).padStart(2, "0")}</span>
                {item}
              </button>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-2 text-[10px] font-mono text-muted-foreground/50">
            <span className="w-1 h-1 rounded-full bg-primary" />
            {formatUptime(uptime)}
          </div>
          <button className="md:hidden text-foreground" onClick={() => setMobileMenu(!mobileMenu)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileMenu ? <path d="M18 6L6 18M6 6l12 12" /> : <><path d="M3 12h18" /><path d="M3 6h18" /><path d="M3 18h18" /></>}
            </svg>
          </button>
        </div>
        <AnimatePresence>
          {mobileMenu && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="md:hidden border-t neon-border overflow-hidden bg-background/95 backdrop-blur-xl">
              {NAV_ITEMS.map((item, i) => (
                <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="flex items-center gap-3 w-full text-left px-6 py-3 text-sm hover:bg-primary/5 hover:text-primary transition-all font-mono">
                  <span className="text-primary/30">{String(i).padStart(2, "0")}</span>
                  {item}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero */}
      <section id="home" className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-[1fr_1.6fr_1fr]">
          {[0, 1, 3].map((offset, idx) => (
            <div key={idx} className="relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={`img-${idx}-${sideIndex}`}
                  src={SIDE_IMAGES[(sideIndex + offset) % SIDE_IMAGES.length]}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                />
              </AnimatePresence>
            </div>
          ))}
          <div className="absolute inset-0 bg-[hsl(var(--hero-overlay))]/85" />
          <div className="absolute inset-0 grid-bg opacity-50" />
        </div>
        <div className="relative z-10 h-full flex flex-col justify-center md:justify-end pb-0 md:pb-20 px-8 md:px-16">
          {/* HUD status bar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6 flex flex-col gap-1"
          >
            <StatusLine label="STATUS" value="ONLINE" active />
            <StatusLine label="LOCATION" value="Eldoret, Kenya 🇰🇪" />
            <StatusLine label="STACK" value="React · Node · Web3" />
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.3 }}>
            <TypeWriter text="Build. Solve. Scale." speed={90} className="text-5xl md:text-8xl font-light tracking-wide block gradient-text" as="h1" />
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 1.2 }} className="mt-4">
            <span className="text-lg md:text-xl text-primary font-mono">
              <span className="text-muted-foreground">~/portfolio $ </span>
              <CyclingTypeWriter
                texts={["Full Stack Developer", "Software Engineer", "IT Consultant"]}
                speed={70}
                deleteSpeed={40}
                pauseDuration={2500}
              />
            </span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.8 }}
            className="mt-4 text-muted-foreground max-w-lg text-sm md:text-base font-mono"
          >
            <span className="text-primary/40">/** </span>
            I design and ship fast, secure, and reliable systems for web and business.
            <span className="text-primary/40"> */</span>
          </motion.p>
          <HeroTerminal />
        </div>
      </section>

      {/* Tagline */}
      <section className="py-20 md:py-28 px-8 md:px-16 max-w-7xl mx-auto relative z-10">
        <FadeIn>
          <HUDCorners className="p-8 md:p-12">
            <TypeWriter
              text="Building technology that transforms communities and empowers sustainable futures"
              speed={45}
              className="text-2xl md:text-5xl font-light tracking-wide leading-tight gradient-text"
              as="h2"
            />
            <div className="mt-6 flex gap-6 font-mono text-xs text-muted-foreground/40">
              <span>v2.0.26</span>
              <span>•</span>
              <span>EST. 2015</span>
              <span>•</span>
              <span>KENYA</span>
            </div>
          </HUDCorners>
        </FadeIn>
      </section>

      {/* About */}
      <section id="about" className="bg-section-alt py-20 md:py-28 px-8 md:px-16 relative scanlines">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <FadeIn>
            <HUDCorners className="p-2">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 via-accent/20 to-primary/30 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <img src={portfolioImg} alt="Denis Kiptoo Kiplagat" className="relative w-full max-w-md rounded-xl" />
                {/* Image overlay data */}
                <div className="absolute bottom-4 left-4 right-4 bg-background/80 backdrop-blur-md rounded-lg p-3 font-mono text-[10px] text-primary/60 flex items-center justify-between">
                  <span>SCAN: COMPLETE</span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    VERIFIED
                  </span>
                </div>
              </div>
            </HUDCorners>
          </FadeIn>
          <FadeIn delay={0.2}>
            <SectionHeader tag="about" title="Meet Denis Kiptoo Kiplagat" />
            <TypeWriter
              text="Founder of Mastoni Enterprises and a passionate full-stack developer, I build systems that solve real problems — from hospital management platforms used across Kenya's sub-county hospitals to agri-tech tools for the World Food Programme."
              speed={35}
              delay={1200}
              className="text-muted-foreground leading-relaxed text-base md:text-lg mb-6 block"
              as="p"
            />
            <TypeWriter
              text="With expertise spanning React, Node.js, blockchain, and mobile development, I've architected solutions in healthcare, education, fintech, and sustainable agriculture."
              speed={35}
              delay={5500}
              className="text-muted-foreground leading-relaxed text-base md:text-lg block"
              as="p"
            />
            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { val: "6+", label: "Years Exp" },
                { val: "10+", label: "Projects" },
                { val: "3", label: "Hospitals" },
              ].map((s) => (
                <div key={s.label} className="glass-card rounded-xl p-4 text-center neon-glow">
                  <div className="text-2xl font-bold text-primary neon-text font-mono">{s.val}</div>
                  <div className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Scrolling tech roles */}
      <div className="py-6 overflow-hidden border-y neon-border relative z-10 bg-background/50">
        <div className="animate-scroll-left flex gap-10 whitespace-nowrap">
          {TECH_ROLES.map((role, i) => (
            <span
              key={i}
              className="text-xl md:text-3xl font-mono tracking-wider"
              style={{ color: i % 3 === 0 ? 'hsl(160 100% 50% / 0.15)' : i % 3 === 1 ? 'hsl(270 80% 65% / 0.15)' : 'hsl(200 100% 60% / 0.15)' }}
            >
              {role}
            </span>
          ))}
        </div>
      </div>

      {/* Skills */}
      <section id="skills" className="py-20 md:py-28 px-8 md:px-16 max-w-7xl mx-auto relative z-10">
        <SectionHeader tag="skills" title="Technical Expertise" subtitle="// technologies I use to build production systems" />
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <FadeIn delay={0.1}>
            <div className="glass-card rounded-2xl p-8 neon-glow hover:neon-glow-strong transition-shadow duration-500">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-primary font-mono text-sm tracking-wider">EXPERT_LEVEL</span>
                <div className="h-px flex-1 bg-primary/20" />
              </div>
              <div className="flex flex-wrap gap-3">
                {["React", "React Native", "Node.js", "MongoDB", "TypeScript", "JavaScript", "Android", "Web3", "Ether.js", "Near.js"].map((s) => (
                  <TechBadge key={s} variant="primary">{s}</TechBadge>
                ))}
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="glass-card rounded-2xl p-8 neon-purple-glow hover:shadow-[0_0_30px_hsl(270_80%_65%/0.3)] transition-shadow duration-500">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-accent font-mono text-sm tracking-wider">INTERMEDIATE</span>
                <div className="h-px flex-1 bg-accent/20" />
              </div>
              <div className="flex flex-wrap gap-3">
                {["Python", "Go", "Rust", "SQL", "Next.js", "Nest.js", "GraphQL", "Docker", "Solidity", "ML", "GCP", "Kotlin"].map((s) => (
                  <TechBadge key={s} variant="accent">{s}</TechBadge>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="bg-section-alt py-20 md:py-28 px-8 md:px-16 relative scanlines">
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeader tag="projects" title="Projects & Impact" subtitle="// systems I've architected and deployed" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {[
              { name: "FarmerLink", desc: "Supply chain management & M&E platform for WFP to ensure farmer sustainability.", tech: ["React", "Node.js", "MongoDB"], highlight: true },
              { name: "Medixplus", desc: "Integrated EMR system deployed across 3 sub-county hospitals in Kenya.", tech: ["React", "Express", "MySQL"] },
              { name: "Apollo Pay", desc: "Decentralized front-end for utility payments in East Africa via blockchain.", tech: ["Web3", "Solidity", "Ether.js"] },
              { name: "JARVIS | BRAIN", desc: "Dashboard integrating Shell's Big Data for worker safety communications.", tech: ["React", "D3.js", "API"] },
              { name: "Seamless", desc: "Meeting room booking application with real-time availability.", tech: ["React Native", "Firebase"] },
              { name: "Galaxy Connect", desc: "Biometric payment system with barcode scanner fallback.", tech: ["Android", "Kotlin", "API"] },
            ].map((p, i) => {
              const isActive = selectedProject === p.name;
              return (
              <FadeIn key={p.name} delay={i * 0.1}>
                <div
                  onClick={() => setSelectedProject(isActive ? null : p.name)}
                  className={`group rounded-2xl p-6 h-full flex flex-col cursor-pointer transition-all duration-500 ${
                    isActive
                      ? "bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/40 neon-glow-strong"
                      : "glass-card hover:border-primary/30 hover:neon-glow"
                  }`}
                >
                  {/* Project header */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-primary animate-pulse" : "bg-muted-foreground/30"}`} />
                    <span className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">PROJECT_{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{p.name}</h3>
                  <p className={`text-sm mb-4 flex-1 ${isActive ? "text-primary/80" : "text-muted-foreground"}`}>{p.desc}</p>
                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {p.tech.map((t) => (
                      <span key={t} className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors ${isActive ? "bg-primary/15 text-primary border-primary/30" : "bg-primary/5 text-primary/60 border-primary/10"}`}>{t}</span>
                    ))}
                  </div>
                  <div className={`h-0.5 bg-gradient-to-r from-primary to-accent transition-all duration-700 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`} />
                </div>
              </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-20 md:py-28 px-8 md:px-16 max-w-7xl mx-auto relative z-10">
        <SectionHeader tag="experience" title="Work History" subtitle="// career.log — reverse chronological" />
        <div className="space-y-6 mt-12">
          {[
            { period: "2023 — Present", company: "Mastoni Enterprises", role: "Founder & Lead Developer", duties: ["Architected Medixplus EMR — used in 3 hospitals", "Biometric attendance systems", "Starlink connectivity services", "School Information Management systems"], active: true },
            { period: "2024", company: "Chebiemit Sub-County Hospital", role: "Software Developer", duties: ["Integrated Hospital Management System", "Staff training & ongoing support"] },
            { period: "2023", company: "St Mary's Kitany Secondary", role: "Software Developer", duties: ["Biometric attendance with parent SMS alerts"] },
            { period: "2021 — 2022", company: "Zipo Milling (Ngao Flour)", role: "Software Developer", duties: ["Web-based integrated ERP system"] },
            { period: "2020", company: "Kaptarakwa Sub-County Hospital", role: "Software Developer", duties: ["Integrated Hospital Management System"] },
            { period: "2015 — 2018", company: "Kificom Computers Ltd", role: "IT Technician", duties: ["Computer repair, networking, ICT sales"] },
          ].map((e, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className={`group glass-card rounded-xl p-6 transition-all duration-500 hover:neon-glow ${e.active ? "border-l-2 border-l-primary" : ""}`}>
                <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                  <div className="flex items-center gap-3 md:w-48 shrink-0">
                    <span className={`w-2 h-2 rounded-full ${e.active ? "bg-primary animate-pulse" : "bg-muted-foreground/20"}`} />
                    <span className="text-xs text-primary/60 font-mono">{e.period}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{e.company}</h3>
                    <p className="text-primary text-sm font-mono mb-3">{e.role}</p>
                    <ul className="space-y-1.5">
                      {e.duties.map((d, j) => (
                        <li key={j} className="text-muted-foreground text-sm flex items-start gap-2">
                          <span className="text-primary/40 mt-1.5 shrink-0">▹</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* WFP Presentation */}
      <section className="bg-section-alt py-20 md:py-28 px-8 md:px-16 relative scanlines">
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeader
            tag="presentations"
            title="Presentations"
            subtitle="Presented FarmerLink to the World Food Programme — a technology platform for supply chain management and data-driven decision making."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
            {[gallery3, gallery4, gallery5, gallery2, gallery1, gallery6].map((img, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <HUDCorners className="p-1">
                  <div className="rounded-xl overflow-hidden cursor-pointer group" onClick={() => setLightbox(img)}>
                    <img src={img} alt={`Presentation ${i + 1}`} className="w-full h-48 md:h-64 object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  </div>
                </HUDCorners>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-20 md:py-28 px-8 md:px-16 max-w-7xl mx-auto relative z-10">
        <SectionHeader tag="gallery" title="Gallery" subtitle="// visual archive" />
        <div className="columns-2 md:columns-3 gap-4 space-y-4 mt-12">
          {[gallery1, gallery2, gallery3, gallery4, gallery5, gallery6].map((img, i) => (
            <FadeIn key={i}>
              <div className="break-inside-avoid rounded-xl overflow-hidden cursor-pointer group border neon-border hover:neon-glow transition-shadow duration-500" onClick={() => setLightbox(img)}>
                <img src={img} alt={`Gallery ${i + 1}`} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="bg-section-alt py-20 md:py-28 px-8 md:px-16 relative scanlines">
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeader tag="education" title="Education" />
          <div className="max-w-md mt-12">
            <FadeIn delay={0.1}>
              <HUDCorners className="p-6 glass-card rounded-xl neon-glow hover:neon-glow-strong transition-shadow duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">DEGREE_01</span>
                </div>
                <h3 className="text-xl font-semibold mb-1">BSc Computer Technology</h3>
                <p className="text-primary font-mono text-sm mb-2">Multimedia University of Kenya</p>
                <p className="text-muted-foreground text-sm font-mono">2015.09 → 2018.01</p>
              </HUDCorners>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 md:py-28 px-8 md:px-16 max-w-7xl mx-auto text-center relative z-10">
        <FadeIn>
          <SectionHeader tag="contact" title="Get In Touch" subtitle="// open for collaborations and new opportunities" className="text-center" />
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
            <a href="mailto:kiplagatdennis02@gmail.com" className="group px-8 py-4 bg-primary text-primary-foreground rounded-xl font-mono font-medium hover:opacity-90 transition-all text-sm neon-glow hover:neon-glow-strong flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/60 group-hover:animate-pulse" />
              kiplagatdennis02@gmail.com
            </a>
            <a href="tel:+254700239591" className="group px-8 py-4 border neon-border rounded-xl font-mono font-medium hover:bg-primary/10 hover:text-primary transition-all text-sm flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 group-hover:bg-primary group-hover:animate-pulse" />
              +254 700 239 591
            </a>
          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="border-t neon-border py-8 px-8 md:px-16 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs font-mono">
            © {new Date().getFullYear()} Denis Kiptoo Kiplagat
          </p>
          <div className="flex items-center gap-4 text-[10px] font-mono text-muted-foreground/40">
            <span className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-primary animate-pulse" />
              SYSTEM_ONLINE
            </span>
            <span>•</span>
            <span>UPTIME: {formatUptime(uptime)}</span>
            <span>•</span>
            <span>BUILT_IN_KENYA 🇰🇪</span>
          </div>
        </div>
      </footer>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-4 cursor-pointer" onClick={() => setLightbox(null)}>
            <HUDCorners className="p-2">
              <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} src={lightbox} alt="Preview" className="max-w-full max-h-[85vh] rounded-xl object-contain" />
            </HUDCorners>
            <button className="absolute top-6 right-6 text-primary text-3xl hover:opacity-70 transition-opacity neon-text font-mono">×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
