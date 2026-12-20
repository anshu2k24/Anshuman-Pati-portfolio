import { Entry, Section } from "./Entries";
import Link from "next/link";

const FEATURED_PROJECTS = [
  {
    name: "nuLLm",
    year: "2026",
    award: "2nd Place, Udaya 2.0",
    tagline: "Testing what language models forget",
    desc: "I implemented gradient ascent and negative preference optimization on models trained with synthetic patient records. I checked which facts still surfaced under different prompts and measured how well each model retained unrelated knowledge.",
    stack: ["Python", "Machine unlearning", "LLM evaluation"],
    codeLink: "https://github.com/anshu2k24/nuLLm",
  },
  {
    name: "Shatru",
    year: "2026",
    slug: "shatru",
    award: "1st Place, Altaria v1.0 (Cyber & AI Track)",
    tagline: "Detecting backdoors during inference",
    desc: "In 24 hours, we built a prototype to flag a possible backdoor as a model runs. I tracked Shannon entropy across layers 6–18 of Phi-3-mini to see how a trigger affected the pattern of activations.",
    stack: ["Python", "Phi-3-mini", "Shannon Entropy", "PyTorch", "Transformers"],
    codeLink: "https://github.com/anshu2k24/shatru",
  },
  {
    name: "Drishti Scene Collector",
    year: "2026",
    paper: "https://ieeexplore.ieee.org/document/11832862",
    award: "IEEE TEMSCON-ASPAC 2026",
    tagline: "Real-time computer vision for campus safety",
    desc: "I designed a YOLOv8 pipeline to spot events such as falls and crowd formation on live campus camera feeds. It ran at 22–25 FPS on an RTX 3050. I wrote up the system as first author for IEEE TEMSCON-ASPAC 2026.",
    stack: ["YOLOv8", "RTSP", "Computer Vision", "Supabase", "Python"],
  },
];

const OTHER_PROJECTS = [
  {
    name: "eRTMAC-NWIS",
    year: "2026",
    award: "Smart India Hackathon · Internal round",
    tagline: "Drilling monitor and nearby well history",
    desc: "Our console pairs live drilling measurements with incident reports from nearby wells. We used sensor readings from the Volve field and 129 historical incidents to put changes in the readings in context.",
    stack: ["Supabase", "PostgreSQL", "WebSockets"],
    codeLink: "https://github.com/anshu2k24/sih26",
  },
  {
    name: "Gani",
    year: "2025",
    slug: "gani",
    award: "Smart India Hackathon · Internal round",
    tagline: "IoT & Computer Vision Early-Warning Platform for Mine Safety",
    desc: "Predicts and detects rockfalls in open-pit mines by fusing live vibration, tilt, and seismic telemetry from ESP32 microcontroller arrays with YOLOv8 visual detection into a Next.js multi-role dashboard with severity-tiered alerts.",
    stack: ["YOLOv8", "ESP32", "Next.js", "Python", "OpenCV", "IoT"],
    codeLink: "https://github.com/anshu2k24/gani",
  },
  {
    name: "EcoAi",
    year: "2024",
    context: "CypherQuest Hackathon",
    desc: "Prompt efficiency optimization tool designed to reduce token consumption and carbon footprint in conversational AI models.",
    stack: ["Next.js", "Prompt Optimization", "LLM APIs"],
    codeLink: "https://github.com/anshu2k24/enhanced-prompt",
  },
  {
    name: "Rock, Paper, and Scissors",
    year: "2024",
    context: "Computer Vision",
    desc: "Real-time hand gesture recognition system built with YOLOv8 and OpenCV, fine-tuned on custom augmented gesture datasets.",
    stack: ["YOLOv8", "OpenCV", "PyTorch", "Python"],
    codeLink: "https://github.com/anshu2k24/rock-paper-scissors",
  },
  {
    name: "UniTech",
    year: "2024",
    context: "ByteXync Hackathon",
    desc: "Campus collaboration and event directory platform connecting students for hackathons, workshops, and inter-college contests.",
    stack: ["JavaScript", "HTML5", "CSS3", "Node.js"],
    codeLink: "https://github.com/anshu2k24/ByteXync-Hunter_Squad.git",
  },
  {
    name: "Password Manager",
    year: "2024",
    context: "Security & Crypto",
    desc: "Desktop credential management tool utilizing Fernet symmetric encryption derived via PBKDF2HMAC with Google Gemini integration.",
    stack: ["Python", "Cryptography", "Pandas"],
    codeLink: "https://github.com/anshu2k24/Password-Manager",
  },
  {
    name: "Glider",
    year: "2024",
    context: "Appreciation Prize, MakerBlitz",
    desc: "Autonomous stabilization system for a physical model glider, utilizing an MPU6050 6-axis IMU for real-time pitch and roll correction.",
    stack: ["Arduino Uno", "MPU6050", "SG90 Servo"],
  },
  {
    name: "NeroBot",
    year: "2024",
    context: "Marine Robotics",
    desc: "Jellyfish-inspired underwater robot designed for marine plastic pollution detection and grasping with computer vision inference.",
    stack: ["YOLO", "OpenCV", "Arduino Uno"],
  },
  {
    name: "PCFR",
    year: "2024",
    context: "IoT Automation",
    desc: "Automated weather protection IoT mechanism that retracts outdoor clothes-drying racks under shelter upon rain detection.",
    stack: ["Arduino Uno", "Rain Sensor", "SG90 Servo"],
  },
];

function ProjectList({ projects }) {
  return (
    <div className="divide-y divide-neutral-200">
      {projects.map((project) => (
        <Entry key={project.name} title={project.name} meta={project.year + " · " + (project.tagline || project.context)}>
          {project.award && <p className="font-medium">{project.award}</p>}
          <p>{project.desc}</p>
          <p className="text-sm text-neutral-600">{project.stack.join(" · ")}</p>
          <div className="flex flex-wrap gap-5 empty:hidden">
            {project.paper && <a href={project.paper}>Read on IEEE Xplore ↗</a>}
            {project.slug && <Link href={`/projects/${project.slug}`}>Case study</Link>}
            {project.codeLink && <a href={project.codeLink}>GitHub</a>}
          </div>
        </Entry>
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="work" title="Projects">
      <div id="projects" className="scroll-mt-24">
        <ProjectList projects={FEATURED_PROJECTS} />
        <details className="group/archive border-t border-neutral-200">
          <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-medium text-blue-700">
            <span className="group-open/archive:hidden">View more projects ({OTHER_PROJECTS.length})</span>
            <span className="hidden group-open/archive:inline">Show fewer projects</span>
            <span aria-hidden="true" className="text-xl group-open/archive:rotate-45">+</span>
          </summary>
          <ProjectList projects={OTHER_PROJECTS} />
        </details>
      </div>
    </Section>
  );
}
