import Image from "next/image";
import { Entry, Section } from "./Entries";

const ACM_PHOTOS = [
  {
    src: "/images/acm_summer_cert.jpeg",
    alt: "Certificate Conferral on Stage at IISc Bangalore",
  },
  {
    src: "/images/acm_dig.jpeg",
    alt: "With Robotics Faculty and Directors at IISc",
  },
  {
    src: "/images/acm_ppl.jpeg",
    alt: "ACM India Summer School Nationwide Cohort at IISc",
  },
  {
    src: "/images/me_iisc.jpeg",
    alt: "At the Historic IISc Bangalore Campus Grounds",
  },
];

const TALKS_AND_ACTIVITIES = [
  {
    title: "Hackathon Technical Defense & Evaluation",
    organization: "Altaria v1.0 & Genesis Club, DSCE",
    year: "2025 – 2026",
    desc: "Defending system architecture, codebases, and edge ML pipelines before hackathon evaluation panels and industry judges. Managing judging platforms and local server infrastructure.",
    image: "/images/hack_explain.jpeg",
  },
  {
    title: "Technical Presentations & Dais Addresses",
    organization: "ACM Chapter & Department Technical Sessions",
    year: "2025 – Present",
    desc: "Presenting technical research on multi-model edge computer vision, runtime LLM telemetry, and edge robotics across student symposiums and technical gatherings.",
    image: "/images/dias_acm.jpeg",
  },
  {
    title: "Keynote EMCEE & Formal Moderation",
    organization: "PsychMic Club & Department Assemblies, DSCE",
    year: "2025 – Present",
    desc: "Stage hosting, keynote speaker introductions, and formal event moderation across institutional assemblies, flagship guest lectures, and student convocations.",
    image: "/images/stage_formal.jpeg",
  },
];

export default function Talks() {
  return (
    <Section id="talks" title="Talks & campus life">
      <div className="flex snap-x gap-3 overflow-x-auto py-5" role="region" aria-label="Event photographs" tabIndex={0}>
        {[
          ...TALKS_AND_ACTIVITIES.map((talk) => ({ src: talk.image, alt: talk.title })),
          { src: "/images/shatru.jpeg", alt: "Shatru at Altaria v1.0" },
          ...ACM_PHOTOS,
        ].map((photo) => (
          <a key={photo.src} href={photo.src} className="shrink-0 snap-start">
            <Image src={photo.src} alt={photo.alt} width={480} height={320}
              className="h-40 w-auto max-w-none rounded-md sm:h-52" />
          </a>
        ))}
      </div>
      {TALKS_AND_ACTIVITIES.map((talk) => (
        <Entry key={talk.title} title={talk.title} meta={talk.year}>
          <p className="font-medium">{talk.organization}</p>
          <p>{talk.desc}</p>
        </Entry>
      ))}
    </Section>
  );
}
