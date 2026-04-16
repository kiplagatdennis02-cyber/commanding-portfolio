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

const NAV_ITEMS = ["Home", "About", "Projects", "Experience", "Gallery", "Contact"];
const SIDE_IMAGES = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6];

const Index = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [sideIndex, setSideIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSideIndex((prev) => (prev + 1) % SIDE_IMAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenu(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="bg-background text-foreground grid-bg relative">
      {/* 3D particle background */}
      <CyberpunkBackground />
      {/* Ambient glow orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 -right-32 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />
      </div>

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-xl border-b neon-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-bold text-xl tracking-tight neon-text" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Denis Kiplagat
          </span>
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-sm text-muted-foreground hover:text-primary px-4 py-2 rounded-lg hover:bg-primary/5 transition-all duration-300"
              >
                {item}
              </button>
            ))}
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
              {NAV_ITEMS.map((item) => (
                <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="block w-full text-left px-6 py-3 text-sm hover:bg-primary/5 hover:text-primary transition-all">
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
          {/* Grid overlay on hero */}
          <div className="absolute inset-0 grid-bg opacity-50" />
        </div>
        <div className="relative z-10 h-full flex flex-col justify-center md:justify-end pb-0 md:pb-20 px-8 md:px-16">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.3 }}>
            <TypeWriter text="Build. Solve. Scale." speed={90} className="text-6xl md:text-8xl font-light tracking-wide block gradient-text" as="h1" />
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
            className="mt-4 text-muted-foreground max-w-lg text-sm md:text-base"
          >
            I design and ship fast, secure, and reliable systems for web and business.
          </motion.p>
          <HeroTerminal />
        </div>
      </section>

      {/* Tagline */}
      <section className="py-20 md:py-28 px-8 md:px-16 max-w-7xl mx-auto relative z-10">
        <FadeIn>
          <TypeWriter
            text="Building technology that transforms communities and empowers sustainable futures"
            speed={45}
            className="text-3xl md:text-5xl font-light tracking-wide leading-tight gradient-text"
            as="h2"
          />
        </FadeIn>
      </section>

      {/* About */}
      <section id="about" className="bg-section-alt py-20 md:py-28 px-8 md:px-16 relative scanlines">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <FadeIn>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 via-accent/20 to-primary/30 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <img src={portfolioImg} alt="Denis Kiptoo Kiplagat" className="relative w-full max-w-md rounded-2xl neon-glow" />
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <TypeWriter text="Meet Denis Kiptoo Kiplagat" speed={60} className="text-3xl md:text-5xl font-light tracking-wide text-foreground mb-6 block" as="h2" />
            <TypeWriter
              text="Founder of Mastoni Enterprises and a passionate full-stack developer, I build systems that solve real problems — from hospital management platforms used across Kenya's sub-county hospitals to agri-tech tools for the World Food Programme."
              speed={35}
              delay={1200}
              className="text-muted-foreground leading-relaxed text-base md:text-lg mb-6 block"
              as="p"
            />
            <TypeWriter
              text="With expertise spanning React, Node.js, blockchain, and mobile development, I've architected solutions in healthcare, education, fintech, and sustainable agriculture. I believe technology should serve communities, and I strive to make that vision a reality every day."
              speed={35}
              delay={5500}
              className="text-muted-foreground leading-relaxed text-base md:text-lg block"
              as="p"
            />
          </FadeIn>
        </div>
      </section>

      {/* Scrolling roles */}
      <div className="py-8 overflow-hidden border-y neon-border relative z-10">
        <div className="animate-scroll-left flex gap-12 whitespace-nowrap">
          {["Developer", "Founder", "Innovator", "Mentor", "Developer", "Founder", "Innovator", "Mentor", "Developer", "Founder", "Innovator", "Mentor"].map((role, i) => (
            <span key={i} className="text-2xl md:text-4xl font-light tracking-wider" style={{ fontFamily: "'Space Grotesk', sans-serif", color: i % 2 === 0 ? 'hsl(160 100% 50% / 0.2)' : 'hsl(270 80% 65% / 0.2)' }}>
              {role}
            </span>
          ))}
        </div>
      </div>

      {/* Skills */}
      <section id="skills" className="py-20 md:py-28 px-8 md:px-16 max-w-7xl mx-auto relative z-10">
        <FadeIn>
          <TypeWriter text="Technical Expertise" speed={65} className="text-3xl md:text-5xl font-light tracking-wide text-foreground mb-12 block" as="h2" />
        </FadeIn>
        <div className="grid md:grid-cols-2 gap-8">
          <FadeIn delay={0.1}>
            <div className="glass-card rounded-2xl p-8 neon-glow hover:neon-glow-strong transition-shadow duration-500">
              <TypeWriter text="Expert" speed={75} className="text-primary font-semibold text-lg mb-4 block neon-text" as="h3" />
              <div className="flex flex-wrap gap-3">
                {["React", "React Native", "Node.js", "MongoDB", "TypeScript", "JavaScript", "Android", "Web3", "Ether.js", "Near.js"].map((s) => (
                  <span key={s} className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20 hover:bg-primary/20 transition-colors">{s}</span>
                ))}
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="glass-card rounded-2xl p-8 neon-purple-glow hover:shadow-[0_0_30px_hsl(270_80%_65%/0.3)] transition-shadow duration-500">
              <TypeWriter text="Intermediate" speed={75} className="text-accent font-semibold text-lg mb-4 block" as="h3" />
              <div className="flex flex-wrap gap-3">
                {["Python", "Go", "Rust", "SQL", "Next.js", "Nest.js", "GraphQL", "Docker", "Solidity", "ML", "GCP", "Kotlin"].map((s) => (
                  <span key={s} className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium border border-accent/20 hover:bg-accent/20 transition-colors">{s}</span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="bg-section-alt py-20 md:py-28 px-8 md:px-16 relative scanlines">
        <div className="max-w-7xl mx-auto relative z-10">
          <FadeIn>
            <TypeWriter text="Projects & Impact" speed={65} className="text-3xl md:text-5xl font-light tracking-wide text-foreground mb-12 block" as="h2" />
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "FarmerLink", desc: "Supply chain management & M&E platform for WFP to ensure farmer sustainability.", highlight: true },
              { name: "Medixplus", desc: "Integrated EMR system deployed across 3 sub-county hospitals in Kenya." },
              { name: "Apollo Pay", desc: "Decentralized front-end for utility payments in East Africa via blockchain." },
              { name: "JARVIS | BRAIN", desc: "Dashboard integrating Shell's Big Data for worker safety communications." },
              { name: "Seamless", desc: "Meeting room booking application with real-time availability." },
              { name: "Galaxy Connect", desc: "Biometric payment system with barcode scanner fallback." },
            ].map((p, i) => (
              <FadeIn key={p.name} delay={i * 0.1}>
                <div className={`group rounded-2xl p-6 h-full flex flex-col transition-all duration-500 ${
                  p.highlight
                    ? "bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/40 neon-glow hover:neon-glow-strong"
                    : "glass-card hover:border-primary/30 hover:neon-glow"
                }`}>
                  <TypeWriter text={p.name} speed={80} delay={i * 300} className="text-xl font-semibold mb-2 block" as="h3" />
                  <TypeWriter text={p.desc} speed={65} delay={i * 300 + 600} className={`text-sm mb-4 flex-1 block ${p.highlight ? "text-primary/80" : "text-muted-foreground"}`} as="p" />
                  <div className="h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-primary to-accent transition-all duration-700" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-20 md:py-28 px-8 md:px-16 max-w-7xl mx-auto relative z-10">
        <FadeIn>
          <TypeWriter text="Experience" speed={75} className="text-3xl md:text-5xl font-light tracking-wide text-foreground mb-12 block" as="h2" />
        </FadeIn>
        <div className="space-y-8">
          {[
            { period: "2023 — Present", company: "Mastoni Enterprises", role: "Founder & Lead Developer", duties: ["Architected Medixplus EMR — used in 3 hospitals", "Biometric attendance systems", "Starlink connectivity services", "School Information Management systems"] },
            { period: "2024", company: "Chebiemit Sub-County Hospital", role: "Software Developer", duties: ["Integrated Hospital Management System", "Staff training & ongoing support"] },
            { period: "2023", company: "St Mary's Kitany Secondary", role: "Software Developer", duties: ["Biometric attendance with parent SMS alerts"] },
            { period: "2021 — 2022", company: "Zipo Milling (Ngao Flour)", role: "Software Developer", duties: ["Web-based integrated ERP system"] },
            { period: "2020", company: "Kaptarakwa Sub-County Hospital", role: "Software Developer", duties: ["Integrated Hospital Management System"] },
            { period: "2015 — 2018", company: "Kificom Computers Ltd", role: "IT Technician", duties: ["Computer repair, networking, ICT sales"] },
          ].map((e, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className="group grid md:grid-cols-[200px_1fr] gap-4 md:gap-8 pb-8 border-b neon-border last:border-0 hover:bg-primary/[0.02] px-4 -mx-4 rounded-xl transition-colors duration-500">
                <TypeWriter text={e.period} speed={75} className="text-sm text-primary/60 font-mono block" as="span" />
                <div>
                  <TypeWriter text={e.company} speed={60} className="text-lg font-semibold block" as="h3" />
                  <TypeWriter text={e.role} speed={75} delay={400} className="text-primary text-sm mb-2 block" as="p" />
                  <ul className="space-y-1">
                    {e.duties.map((d, j) => (
                      <TypeWriter key={j} text={`▸ ${d}`} speed={35} delay={700 + j * 300} className="text-muted-foreground text-sm block" as="li" />
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* WFP Presentation */}
      <section className="bg-section-alt py-20 md:py-28 px-8 md:px-16 relative scanlines">
        <div className="max-w-7xl mx-auto relative z-10">
          <FadeIn>
            <TypeWriter text="Presentations" speed={65} className="text-3xl md:text-5xl font-light tracking-wide text-foreground mb-4 block" as="h2" />
            <TypeWriter
              text="Presented FarmerLink to the World Food Programme — a technology platform for supply chain management and data-driven decision making for sustainable farming."
              speed={35}
              delay={600}
              className="text-muted-foreground text-lg mb-10 max-w-2xl block"
              as="p"
            />
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[gallery3, gallery4, gallery5, gallery2, gallery1, gallery6].map((img, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="rounded-2xl overflow-hidden cursor-pointer group border neon-border hover:neon-glow transition-shadow duration-500" onClick={() => setLightbox(img)}>
                  <img src={img} alt={`Presentation ${i + 1}`} className="w-full h-48 md:h-64 object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-20 md:py-28 px-8 md:px-16 max-w-7xl mx-auto relative z-10">
        <FadeIn>
          <TypeWriter text="Gallery" speed={75} className="text-3xl md:text-5xl font-light tracking-wide text-foreground mb-12 block" as="h2" />
        </FadeIn>
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {[gallery1, gallery2, gallery3, gallery4, gallery5, gallery6].map((img, i) => (
            <FadeIn key={i}>
              <div className="break-inside-avoid rounded-2xl overflow-hidden cursor-pointer group border neon-border hover:neon-glow transition-shadow duration-500" onClick={() => setLightbox(img)}>
                <img src={img} alt={`Gallery ${i + 1}`} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="bg-section-alt py-20 md:py-28 px-8 md:px-16 relative scanlines">
        <div className="max-w-7xl mx-auto relative z-10">
          <FadeIn>
            <TypeWriter text="Education" speed={75} className="text-3xl md:text-5xl font-light tracking-wide text-foreground mb-12 block" as="h2" />
          </FadeIn>
          <div className="max-w-md">
            <FadeIn delay={0.1}>
              <div className="glass-card rounded-2xl p-8 neon-glow hover:neon-glow-strong transition-shadow duration-500">
                <TypeWriter text="BSc Computer Technology" speed={60} className="text-xl font-semibold mb-1 block" as="h3" />
                <TypeWriter text="Multimedia University of Kenya" speed={75} delay={800} className="text-primary mb-2 block" as="p" />
                <TypeWriter text="September 2015 — January 2018" speed={45} delay={1600} className="text-muted-foreground text-sm block" as="p" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 md:py-28 px-8 md:px-16 max-w-7xl mx-auto text-center relative z-10">
        <FadeIn>
          <TypeWriter text="Get In Touch" speed={75} className="text-3xl md:text-5xl font-light tracking-wide text-foreground mb-6 block" as="h2" />
          <TypeWriter
            text="Have a project in mind or want to collaborate? Let's connect."
            speed={40}
            delay={700}
            className="text-muted-foreground text-lg mb-10 max-w-lg mx-auto block"
            as="p"
          />
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="mailto:kiplagatdennis02@gmail.com" className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-all text-sm neon-glow hover:neon-glow-strong">
              kiplagatdennis02@gmail.com
            </a>
            <a href="tel:+254700239591" className="px-8 py-4 border neon-border rounded-full font-medium hover:bg-primary/10 hover:text-primary transition-all text-sm">
              +254 700 239 591
            </a>
          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="border-t neon-border py-8 px-8 md:px-16 text-center relative z-10">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} Denis Kiptoo Kiplagat. Built with passion from Kenya 🇰🇪
        </p>
      </footer>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-4 cursor-pointer" onClick={() => setLightbox(null)}>
            <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} src={lightbox} alt="Preview" className="max-w-full max-h-[90vh] rounded-xl object-contain neon-glow-strong" />
            <button className="absolute top-6 right-6 text-primary text-3xl hover:opacity-70 transition-opacity neon-text">✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
