import { Entry, Section } from "./Entries";

const TALKS_AND_ACTIVITIES = [
  {
    title: "Hackathon Technical Defense & Evaluation",
    organization: "Altaria v1.0 & Genesis Club, DSCE",
    year: "2025 – 2026",
    desc: "Defending system architecture, codebases, and edge ML pipelines before hackathon evaluation panels and industry judges. Managing judging platforms and local server infrastructure.",
  },
  {
    title: "Technical Presentations & Dais Addresses",
    organization: "ACM Chapter & Department Technical Sessions",
    year: "2025 – Present",
    desc: "Presenting technical research on multi-model edge computer vision, runtime LLM telemetry, and edge robotics across student symposiums and technical gatherings.",
  },
  {
    title: "Keynote EMCEE & Formal Moderation",
    organization: "PsychMic Club & Department Assemblies, DSCE",
    year: "2025 – Present",
    desc: "Stage hosting, keynote speaker introductions, and formal event moderation across institutional assemblies, flagship guest lectures, and student convocations.",
  },
];

export default function Talks() {
  return (
    <Section id="talks" title="Talks & campus life">
      {TALKS_AND_ACTIVITIES.map((talk) => (
        <Entry key={talk.title} title={talk.title} meta={talk.year}>
          <p className="font-medium">{talk.organization}</p>
          <p>{talk.desc}</p>
        </Entry>
      ))}
    </Section>
  );
}
