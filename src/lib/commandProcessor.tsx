import React from "react";
import {
  aboutText, skills, experience, projects, education,
  presentations, contact, profileImage, galleryImages,
} from "@/data/resumeData";

interface CommandResult {
  lines?: string[];
  component?: React.ReactNode;
}

export function processCommand(
  cmd: string,
  setGalleryPreview: (src: string | null) => void
): CommandResult {
  const lower = cmd.toLowerCase().trim();

  switch (lower) {
    case "help":
      return {
        lines: [
          "",
          "  {cyan:Available Commands:}",
          "",
          "  {yellow:about}          — Who am I",
          "  {yellow:skills}         — Technical skills",
          "  {yellow:experience}     — Work history",
          "  {yellow:projects}       — Things I've built",
          "  {yellow:education}      — Academic background",
          "  {yellow:presentations}  — Talks & demos",
          "  {yellow:gallery}        — Photo gallery",
          "  {yellow:resume}         — Full resume overview",
          "  {yellow:contact}        — Get in touch",
          "  {yellow:whoami}         — Quick intro",
          "  {yellow:theme light|dark} — Switch theme",
          "  {yellow:sound}          — Toggle typing sounds",
          "  {yellow:clear}          — Clear terminal",
          "",
        ],
      };

    case "whoami":
      return {
        lines: [
          "",
          "  Denis Kiptoo Kiplagat",
          "  Full-Stack Developer & Founder @ Mastoni Enterprises",
          "  Eldoret, Kenya 🇰🇪",
          "",
        ],
      };

    case "about":
      return {
        component: <AboutComponent />,
      };

    case "skills":
      return {
        lines: [
          "",
          "  {cyan:═══ Technical Skills ═══}",
          "",
          ...Object.entries(skills).flatMap(([level, list]) => [
            `  {yellow:${level}:}`,
            `  ${list.map((s) => `{cyan:${s}}`).join("  ")}`,
            "",
          ]),
        ],
      };

    case "experience":
      return {
        lines: [
          "",
          "  {cyan:═══ Work Experience ═══}",
          "",
          ...experience.flatMap((e) => [
            `  {yellow:${e.period}}`,
            `  {cyan:${e.company}} — ${e.role}`,
            ...e.duties.map((d) => `    • ${d}`),
            "",
          ]),
        ],
      };

    case "projects":
      return {
        lines: [
          "",
          "  {cyan:═══ Projects ═══}",
          "",
          ...projects.flatMap((p) => [
            `  {yellow:▸ ${p.name}}`,
            `    ${p.description}`,
            `    {dim:Stack:} ${p.tech.map((t) => `{cyan:${t}}`).join(", ")}`,
            ...(p.link ? [`    {blue:${p.link}}`] : []),
            "",
          ]),
        ],
      };

    case "education":
      return {
        lines: [
          "",
          "  {cyan:═══ Education ═══}",
          "",
          ...education.flatMap((e) => [
            `  {yellow:${e.degree}}`,
            `  ${e.institution}`,
            `  {dim:${e.period}}`,
            "",
          ]),
        ],
      };

    case "contact":
      return {
        lines: [
          "",
          "  {cyan:═══ Contact ═══}",
          "",
          `  {yellow:Email:}  ${contact.email}`,
          `  {yellow:Phone:}  ${contact.phone}`,
          `  {yellow:Addr:}   ${contact.location}`,
          "",
          "  {dim:Feel free to reach out!}",
          "",
        ],
      };

    case "resume":
      return {
        lines: [
          "",
          "  {cyan:═══ Resume — Denis Kiptoo Kiplagat ═══}",
          "",
          "  {yellow:Skills:}",
          ...Object.entries(skills).flatMap(([level, list]) => [
            `    {dim:${level}:} ${list.join(", ")}`,
          ]),
          "",
          "  {yellow:Experience:}",
          ...experience.slice(0, 4).flatMap((e) => [
            `    {cyan:${e.company}} (${e.period}) — ${e.role}`,
          ]),
          `    {dim:... and ${experience.length - 4} more positions}`,
          "",
          "  {yellow:Education:}",
          ...education.map((e) => `    ${e.degree} — ${e.institution}`),
          "",
          '  {dim:Type "experience", "skills", "projects" for details.}',
          "",
        ],
      };

    case "presentations":
      return {
        component: <PresentationsComponent />,
      };

    case "gallery":
      return {
        component: <GalleryComponent setPreview={setGalleryPreview} />,
      };

    default:
      return {
        lines: [
          "",
          `  {red:Command not found:} ${cmd}`,
          '  {dim:Type "help" for available commands.}',
          "",
        ],
      };
  }
}

function AboutComponent() {
  return (
    <div className="flex flex-col md:flex-row gap-4 my-2 items-start">
      <img
        src={profileImage}
        alt="Denis Kiptoo Kiplagat"
        className="w-28 h-28 rounded-lg object-cover border-2 border-[hsl(var(--primary))] shrink-0"
      />
      <pre className="whitespace-pre-wrap text-foreground text-sm md:text-base leading-relaxed">
        {aboutText}
      </pre>
    </div>
  );
}

function GalleryComponent({ setPreview }: { setPreview: (s: string | null) => void }) {
  return (
    <div className="my-2">
      <pre className="terminal-cyan mb-2 text-sm md:text-base">  ═══ Gallery — WFP FarmerLink Presentation ═══</pre>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-w-2xl">
        {galleryImages.map((img, i) => (
          <div
            key={i}
            className="group cursor-pointer relative overflow-hidden rounded-md border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))] transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              setPreview(img.src);
            }}
          >
            <img
              src={img.src}
              alt={img.caption}
              className="w-full h-32 md:h-40 object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/70 px-2 py-1 text-xs text-[hsl(var(--terminal-white))] opacity-0 group-hover:opacity-100 transition-opacity">
              {img.caption}
            </div>
          </div>
        ))}
      </div>
      <pre className="terminal-dim text-xs mt-2">  Click an image to preview.</pre>
    </div>
  );
}

function PresentationsComponent() {
  return (
    <div className="my-2">
      <pre className="terminal-cyan mb-2 text-sm md:text-base">  ═══ Presentations ═══</pre>
      {presentations.map((p, i) => (
        <div key={i} className="mb-4">
          <pre className="terminal-yellow text-sm md:text-base">  ▸ {p.title}</pre>
          <pre className="text-foreground text-sm ml-4 whitespace-pre-wrap">{p.description}</pre>
          <pre className="terminal-dim text-xs ml-4">Venue: {p.venue}</pre>
          <div className="flex gap-2 ml-4 mt-2 overflow-x-auto">
            {p.images.map((img, j) => (
              <img
                key={j}
                src={img}
                alt={`${p.title} - slide ${j + 1}`}
                className="w-40 h-28 object-cover rounded border border-[hsl(var(--border))]"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
