import portfolioImg from "@/assets/portfolio.jpeg";
import gallery1 from "@/assets/gallery/1.jpeg";
import gallery2 from "@/assets/gallery/2.jpeg";
import gallery3 from "@/assets/gallery/3.jpeg";
import gallery4 from "@/assets/gallery/4.jpeg";
import gallery5 from "@/assets/gallery/5.jpeg";
import gallery6 from "@/assets/gallery/6.jpeg";

export const profileImage = portfolioImg;

export const galleryImages = [
  { src: gallery1, caption: "At WFP KilimoBizz event" },
  { src: gallery2, caption: "Training session with stakeholders" },
  { src: gallery3, caption: "Presenting FarmerLink to WFP" },
  { src: gallery4, caption: "FarmerLink demo at Kenya School of Government" },
  { src: gallery5, caption: "Pitching sustainable farming tech solutions" },
  { src: gallery6, caption: "Farm to Market Alliance team" },
];

export const aboutText = `Hi, I'm Denis Kiptoo Kiplagat — a full-stack software developer from Kenya.

I build systems that solve real problems: hospital management platforms,
biometric attendance systems, school ERPs, and agri-tech tools for
organizations like the World Food Programme.

I'm passionate about using technology for sustainable farming, having
developed FarmerLink — a monitoring and evaluation app that helps ensure
farmer sustainability across supply chains.

When I'm not coding, I'm probably setting up Starlink connections in
rural Kenya or tinkering with Web3 payment systems.`;

export const skills = {
  "Expert": [
    "React", "React Native", "Node.js", "MongoDB", "TypeScript",
    "JavaScript", "Native Android", "Web3", "Ether.js", "Near.js"
  ],
  "Intermediate": [
    "SQL", "Python", "Go", "Django", "Solidity", "Next.js", "Rust",
    "Nest.js", "GraphQL", "REST", "Machine Learning", "Google Cloud",
    "Docker", "Kotlin", "wagmi-react"
  ],
};

export const experience = [
  {
    period: "07.2023 — Present",
    company: "Mastoni Enterprises",
    role: "Founder & Lead Developer",
    duties: [
      "Architected Medixplus — EMR system used in 4+ sub-county hospitals",
      "Developed biometric attendance system",
      "Offer Starlink Internet connectivity services",
      "Developed school Information Management system",
    ],
  },
  {
    period: "09.2024 — 10.2024",
    company: "Chebiemit Sub-County Hospital",
    role: "Software Developer",
    duties: [
      "Developed & installed integrated Hospital Management System",
      "Staff training and ongoing support",
    ],
  },
  {
    period: "04.2023 — 05.2023",
    company: "Kaptilol Mixed Day Secondary",
    role: "Software Developer",
    duties: [
      "Architected integrated school information management system",
      "Staff training and IT support",
    ],
  },
  {
    period: "04.2023 — 05.2023",
    company: "St Mary's Kitany Secondary School",
    role: "Software Developer",
    duties: [
      "Built biometric attendance system with parent SMS alerts",
    ],
  },
  {
    period: "10.2021 — 01.2022",
    company: "Zipo Milling Company (Ngao Flour)",
    role: "Software Developer",
    duties: [
      "Developed web-based integrated ERP system",
      "IT support",
    ],
  },
  {
    period: "04.2020 — 06.2020",
    company: "Kaptarakwa Sub-County Hospital",
    role: "Software Developer",
    duties: [
      "Developed & installed integrated Hospital Management System",
    ],
  },
  {
    period: "03.2020 — 04.2020",
    company: "Kitany Vocational Training Centre",
    role: "ICT Instructor (Volunteer)",
    duties: [
      "ICT instructor for youth vocational training",
      "College Information Management system development",
    ],
  },
  {
    period: "02.2015 — 12.2018",
    company: "Kificom Computers Ltd, Eldoret",
    role: "IT Technician",
    duties: [
      "Computer repair and maintenance",
      "Networking",
      "Sales of ICT equipment",
    ],
  },
];

export const projects = [
  {
    name: "FarmerLink",
    description: "Supply chain management & data-driven decision making platform for farmers, processors, suppliers and buyers. Built for WFP to monitor and evaluate farmer sustainability.",
    tech: ["React", "Node.js", "MongoDB", "React Native"],
    link: null,
  },
  {
    name: "Medixplus",
    description: "Integrated electronic medical records system deployed across 4+ sub-county hospitals in Kenya.",
    tech: ["React", "Node.js", "MongoDB"],
    link: null,
  },
  {
    name: "Apollo Pay",
    description: "Decentralized front-end for utility payments in East Africa using blockchain.",
    tech: ["Styled Components", "Ether.js", "Near.js"],
    link: null,
  },
  {
    name: "JARVIS | BRAIN",
    description: "Dashboard integrating Shell's Big Data for custom communication to improve worker safety.",
    tech: ["React", "LESS"],
    link: null,
  },
  {
    name: "Seamless",
    description: "Meeting room booking application with real-time availability.",
    tech: ["React Native", "Firebase", "GraphQL", "Google Functions"],
    link: null,
  },
  {
    name: "Galaxy Connect",
    description: "Biometric payment system with barcode scanner fallback for accessibility.",
    tech: ["Native Android"],
    link: null,
  },
  {
    name: "Ucan",
    description: "Staff transport application with real-time tracking.",
    tech: ["React Native", "MongoDB", "Socket.io", "Redis"],
    link: null,
  },
];

export const education = [
  {
    degree: "Bachelor of Science in Computer Technology",
    institution: "Multimedia University of Kenya",
    period: "September 2015 — January 2018",
  },
  {
    degree: "Kenya Certificate of Secondary Education (A-)",
    institution: "Mother of Apostles Seminary",
    period: "Completed 2014",
  },
];

export const presentations = [
  {
    title: "FarmerLink: Technology for Sustainable Farming",
    description: "Presented to World Food Programme on using technology for supply chain management and data-driven decision making for farmers. Demonstrated the FarmerLink monitoring & evaluation app.",
    venue: "Kenya School of Government",
    images: [gallery3, gallery4, gallery5],
  },
];

export const contact = {
  email: "kiplagatdennis02@gmail.com",
  phone: "+254700239591",
  location: "P.O BOX 694 30100, Kenya",
};
