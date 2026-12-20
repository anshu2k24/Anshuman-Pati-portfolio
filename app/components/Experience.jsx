import { Entry, Section } from "./Entries";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experience.map((job) => (
        <Entry key={job.company} title={job.role} meta={job.company + " · " + job.duration}>
          <ul className="list-disc space-y-2 pl-5">
            {job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
          <p className="text-sm">{job.tech.join(" · ")}</p>
        </Entry>
      ))}
    </Section>
  );
}
