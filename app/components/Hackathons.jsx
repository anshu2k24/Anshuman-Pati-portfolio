import { Entry, Section } from "./Entries";

const hackathons = [
  {
    event: "Lenskart Vision Hacks",
    project: "We built MeetNotes, an Android app that turns meeting transcripts into summaries, decisions and action items. It runs offline on the phone.",
    achievement: "Top 150 out of 3,000 builders across India",
  },
  {
    event: "Udaya 2.0",
    project: "nuLLm · Testing whether language models forget targeted information.",
    achievement: "2nd place",
    githubLink: "https://github.com/anshu2k24/nuLLm",
  },
  {
    event: "Smart India Hackathon 2026",
    project: "eRTMAC-NWIS · Drilling data and incident history from nearby wells, PS26121.",
    achievement: "Internal round",
    githubLink: "https://github.com/anshu2k24/sih26",
  },
  {
    event: "Altaria v1.0",
    project: "Shatru · Monitoring language models during inference in a 24-hour hackathon.",
    achievement: "1st place · Cyber and AI",
    githubLink: "https://github.com/anshu2k24/shatru",
  },
  {
    event: "HackmanX",
    project: "Helped run the technical side of the event for 28 teams.",
    achievement: "Technical team",
    demoLink: "https://hackman.dsce.in/",
  },
  {
    event: "Hackman v9",
    project: "Supported judging and technical operations for over 50 teams.",
    achievement: "Technical team",
  },
  {
    event: "Catalysis 4.0",
    project: "Coordinated the Coding Relay competition at DSCE.",
    achievement: "Organiser",
  },
  {
    event: "CodeUtsava 9.0 NIT Raipur",
    project: "JAR - own everything you generate using AI",
    achievement: "Certificate of Participation",
    demoLink: "https://brahmacoders.vercel.app/"
  },
  {
    event: "Hackman V8",
    project: "Hosted and volunteered with Genesis Club",
    achievement: "Organising team",
    githubLink: "https://github.com/anshu2k24/Hackman_V8",
  },
  {
    event: "Recursive V2",
    project: "VIP Chakra - VIP threat detection system",
    achievement: "Certificate of Participation",
  },
  {
    event: "CypherQuest Hackathon",
    project: "EcoAi",
    achievement: "Certificate of Participation",
    certificateLink: "https://drive.google.com/file/d/1lqBhTO7rpfClabJrgnhJabDsLhljGzwq/view?usp=sharing",
    githubLink: "https://github.com/anshu2k24/enhanced-prompt",
  },
  {
    event: "MakerBlitz Hackathon",
    project: "Glider",
    achievement: "Appreciation Prize",
    certificateLink: "https://drive.google.com/file/d/1fjOZATViAGXAf5Mi6BTpRist7EWQcfq-/view?usp=sharing",
  },
  {
    event: "ByteXync Hackathon",
    project: "UniTech",
    achievement: "Certificate of Participation",
    certificateLink: "https://drive.google.com/file/d/14vdYZxKt7c3HrT9T0TZywsGTi979__Lc/view?usp=sharing",
    githubLink: "https://github.com/anshu2k24/ByteXync-Hunter_Squad.git",
  },
  {
    event: "Confluence Hackathon",
    project: "StudyAI",
    achievement: "Top 10",
    certificateLink: "https://drive.google.com/file/d/1JAG4AEPpChdb7DnOo1HYBk2cjJOPH0FW/view?usp=drive_link",
  },
  {
    event: "TechTrek",
    project: "Roomigo - Pg Accommodation Finder",
    achievement: "Certificate of Participation",
    certificateLink: "https://drive.google.com/file/d/1HcWQVYyG1BU_TaUN-6VQgH-XpEsI9jtH/view?usp=sharing",
  },
  {
    event: "Smart India Hackathon 2025",
    project: "Gani · Mine safety monitoring",
    achievement: "Qualified · internal round",
    githubLink: "https://github.com/anshu2k24/gani",
    demoLink: "http://ganiai.vercel.app/"
  },
];

export default function Hackathons() {
  return (
    <Section id="hackathons" title="Hackathons & competitions">
      {hackathons.map((item) => (
        <Entry key={item.event} title={item.event} meta={item.achievement}>
          <p>{item.project}</p>
          <div className="flex flex-wrap gap-6">
            {item.githubLink && <a href={item.githubLink}>GitHub</a>}
            {item.certificateLink && <a href={item.certificateLink}>Certificate</a>}
            {item.demoLink && <a href={item.demoLink}>Website</a>}
          </div>
        </Entry>
      ))}
    </Section>
  );
}
