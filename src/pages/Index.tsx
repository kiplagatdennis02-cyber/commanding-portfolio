import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import portfolioImg from "@/assets/portfolio.jpeg";
import gallery1 from "@/assets/gallery/1.jpeg";
import gallery2 from "@/assets/gallery/2.jpeg";
import gallery3 from "@/assets/gallery/3.jpeg";
import gallery4 from "@/assets/gallery/4.jpeg";
import gallery5 from "@/assets/gallery/5.jpeg";
import gallery6 from "@/assets/gallery/6.jpeg";
import { FadeIn, SpacedHeading } from "@/components/Animations";

const NAV_ITEMS = ["Home", "About", "Projects", "Experience", "Gallery", "Contact"];

const Index = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenu(false);
  };

  return (
    <div className="bg-background text-foreground">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-bold text-xl tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Denis Kiplagat
          </span>
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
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
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-border overflow-hidden bg-background"
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase())}
                  className="block w-full text-left px-6 py-3 text-sm hover:bg-muted transition-colors"
                >
                  {item}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero */}
      <section id="home" className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-3">
          {[gallery3, portfolioImg, gallery4].map((img, i) => (
            <div key={i} className="relative overflow-hidden">
              <img src={img} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
          <div className="absolute inset-0 bg-hero-overlay/70" />
        </div>
        <div className="relative z-10 h-full flex flex-col justify-end pb-20 px-8 md:px-16">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-8xl font-light text-white tracking-wide"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Denis Kiplagat
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-white/60 text-lg md:text-xl mt-4 max-w-xl"
          >
            Full-Stack Developer & Founder
          </motion.p>
        </div>
      </section>

      {/* Tagline */}
      <section className="py-20 md:py-28 px-8 md:px-16 max-w-7xl mx-auto">
        <FadeIn>
          <SpacedHeading
            text="Building technology that transforms communities and empowers sustainable futures"
            className="text-muted-foreground leading-tight"
          />
        </FadeIn>
      </section>

      {/* About */}
      <section id="about" className="bg-section-alt py-20 md:py-28 px-8 md:px-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <img
              src={portfolioImg}
              alt="Denis Kiptoo Kiplagat"
              className="w-full max-w-md rounded-2xl shadow-xl"
            />
          </FadeIn>
          <FadeIn delay={0.2}>
            <SpacedHeading text="Meet Denis Kiptoo Kiplagat" className="text-foreground mb-6" />
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg mb-6">
              Founder of Mastoni Enterprises and a passionate full-stack developer, I build systems that solve 
              real problems — from hospital management platforms used across Kenya's sub-county hospitals to 
              agri-tech tools for the World Food Programme.
            </p>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              With expertise spanning React, Node.js, blockchain, and mobile development, I've architected 
              solutions in healthcare, education, fintech, and sustainable agriculture. I believe technology 
              should serve communities, and I strive to make that vision a reality every day.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Scrolling roles */}
      <div className="py-8 overflow-hidden border-y border-border">
        <div className="animate-scroll-left flex gap-12 whitespace-nowrap">
          {["Developer", "Founder", "Innovator", "Mentor", "Developer", "Founder", "Innovator", "Mentor", "Developer", "Founder", "Innovator", "Mentor"].map((role, i) => (
            <span key={i} className="text-2xl md:text-4xl font-light text-muted-foreground/40 tracking-wider" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {role}
            </span>
          ))}
        </div>
      </div>

      {/* Skills */}
      <section className="py-20 md:py-28 px-8 md:px-16 max-w-7xl mx-auto">
        <FadeIn>
          <SpacedHeading text="Technical Expertise" className="text-foreground mb-12" />
        </FadeIn>
        <div className="grid md:grid-cols-2 gap-8">
          <FadeIn delay={0.1}>
            <div className="bg-card rounded-2xl p-8 border border-border">
              <h3 className="text-primary font-semibold text-lg mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Expert</h3>
              <div className="flex flex-wrap gap-3">
                {["React", "React Native", "Node.js", "MongoDB", "TypeScript", "JavaScript", "Android", "Web3", "Ether.js", "Near.js"].map((s) => (
                  <span key={s} className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">{s}</span>
                ))}
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="bg-card rounded-2xl p-8 border border-border">
              <h3 className="text-accent font-semibold text-lg mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Intermediate</h3>
              <div className="flex flex-wrap gap-3">
                {["Python", "Go", "Rust", "SQL", "Next.js", "Nest.js", "GraphQL", "Docker", "Solidity", "ML", "GCP", "Kotlin"].map((s) => (
                  <span key={s} className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium">{s}</span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="bg-section-alt py-20 md:py-28 px-8 md:px-16">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <SpacedHeading text="Projects & Impact" className="text-foreground mb-12" />
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "FarmerLink", desc: "Supply chain management & M&E platform for WFP to ensure farmer sustainability.", tech: ["React", "Node.js", "MongoDB", "React Native"], highlight: true },
              { name: "Medixplus", desc: "Integrated EMR system deployed across 3 sub-county hospitals in Kenya.", tech: ["React", "Node.js", "MongoDB"] },
              { name: "Apollo Pay", desc: "Decentralized front-end for utility payments in East Africa via blockchain.", tech: ["Ether.js", "Near.js"] },
              { name: "JARVIS | BRAIN", desc: "Dashboard integrating Shell's Big Data for worker safety communications.", tech: ["React", "LESS"] },
              { name: "Seamless", desc: "Meeting room booking application with real-time availability.", tech: ["React Native", "Firebase", "GraphQL"] },
              { name: "Galaxy Connect", desc: "Biometric payment system with barcode scanner fallback.", tech: ["Native Android"] },
            ].map((p, i) => (
              <FadeIn key={p.name} delay={i * 0.1}>
                <div className={`rounded-2xl p-6 border h-full flex flex-col ${p.highlight ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border"}`}>
                  <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{p.name}</h3>
                  <p className={`text-sm mb-4 flex-1 ${p.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{p.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className={`text-xs px-3 py-1 rounded-full ${p.highlight ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{t}</span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-20 md:py-28 px-8 md:px-16 max-w-7xl mx-auto">
        <FadeIn>
          <SpacedHeading text="Experience" className="text-foreground mb-12" />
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
              <div className="grid md:grid-cols-[200px_1fr] gap-4 md:gap-8 pb-8 border-b border-border last:border-0">
                <span className="text-sm text-muted-foreground font-medium">{e.period}</span>
                <div>
                  <h3 className="text-lg font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{e.company}</h3>
                  <p className="text-primary text-sm mb-2">{e.role}</p>
                  <ul className="space-y-1">
                    {e.duties.map((d, j) => (
                      <li key={j} className="text-muted-foreground text-sm">• {d}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* WFP Presentation */}
      <section className="bg-section-alt py-20 md:py-28 px-8 md:px-16">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <SpacedHeading text="Presentations" className="text-foreground mb-4" />
            <p className="text-muted-foreground text-lg mb-10 max-w-2xl">
              Presented FarmerLink to the World Food Programme — a technology platform for supply chain management 
              and data-driven decision making for sustainable farming.
            </p>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[gallery3, gallery4, gallery5, gallery2, gallery1, gallery6].map((img, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div
                  className="rounded-2xl overflow-hidden cursor-pointer group border border-border"
                  onClick={() => setLightbox(img)}
                >
                  <img src={img} alt={`Presentation ${i + 1}`} className="w-full h-48 md:h-64 object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-20 md:py-28 px-8 md:px-16 max-w-7xl mx-auto">
        <FadeIn>
          <SpacedHeading text="Gallery" className="text-foreground mb-12" />
        </FadeIn>
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {[gallery1, gallery2, gallery3, gallery4, gallery5, gallery6].map((img, i) => (
            <FadeIn key={i}>
              <div
                className="break-inside-avoid rounded-2xl overflow-hidden cursor-pointer group border border-border"
                onClick={() => setLightbox(img)}
              >
                <img src={img} alt={`Gallery ${i + 1}`} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="bg-section-alt py-20 md:py-28 px-8 md:px-16">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <SpacedHeading text="Education" className="text-foreground mb-12" />
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-6">
            <FadeIn delay={0.1}>
              <div className="bg-card rounded-2xl p-8 border border-border">
                <h3 className="text-xl font-semibold mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>BSc Computer Technology</h3>
                <p className="text-primary mb-2">Multimedia University of Kenya</p>
                <p className="text-muted-foreground text-sm">September 2015 — January 2018</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-card rounded-2xl p-8 border border-border">
                <h3 className="text-xl font-semibold mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>KCSE — A- (Minus)</h3>
                <p className="text-primary mb-2">Mother of Apostles Seminary</p>
                <p className="text-muted-foreground text-sm">Completed 2014</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 md:py-28 px-8 md:px-16 max-w-7xl mx-auto text-center">
        <FadeIn>
          <SpacedHeading text="Get In Touch" className="text-foreground mb-6" />
          <p className="text-muted-foreground text-lg mb-10 max-w-lg mx-auto">
            Have a project in mind or want to collaborate? Let's connect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="mailto:kiplagatdennis02@gmail.com"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity text-sm"
            >
              kiplagatdennis02@gmail.com
            </a>
            <a
              href="tel:+254700239591"
              className="px-8 py-4 border border-border rounded-full font-medium hover:bg-muted transition-colors text-sm"
            >
              +254 700 239 591
            </a>
          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-8 md:px-16 text-center">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} Denis Kiptoo Kiplagat. Built with passion from Kenya 🇰🇪
        </p>
      </footer>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setLightbox(null)}
          >
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightbox}
              alt="Preview"
              className="max-w-full max-h-[90vh] rounded-xl object-contain"
            />
            <button className="absolute top-6 right-6 text-white text-3xl hover:opacity-70 transition-opacity">✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
