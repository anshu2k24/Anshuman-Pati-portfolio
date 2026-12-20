import { Entry, Section } from "./Entries";

const TALKS_AND_ACTIVITIES = [
  {
    title: "Presenting Shatru to the judges",
    organization: "Altaria v1.0 & Genesis Club, DSCE",
    year: "2025 – 2026",
    desc: "At Altaria, I walked the judges through how Shatru looks for signs of a backdoor while a language model is running.",
  },
  {
    title: "Technical talks on computer vision and robotics",
    organization: "ACM Chapter & Department Technical Sessions",
    year: "2025 – Present",
    desc: "I speak to fellow students about how we process live camera feeds, what happens inside language models and how to run ML on limited hardware.",
  },
  {
    title: "Hosting college events",
    organization: "PsychMic Club & Department Assemblies, DSCE",
    year: "2025 – Present",
    desc: "As a PsychMic emcee, I’ve hosted around seven events, introducing guest speakers and guiding audiences through the programme.",
  },
];

export default function Talks() {
  return (
    <Section id="talks" title="Speaking & hosting">
      {TALKS_AND_ACTIVITIES.map((talk) => (
        <Entry key={talk.title} title={talk.title} meta={talk.year}>
          <p className="font-medium">{talk.organization}</p>
          <p>{talk.desc}</p>
        </Entry>
      ))}
    </Section>
  );
}
