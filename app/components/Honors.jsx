import { Entry, Section } from "./Entries";

const honors = [
  ["Lenskart Vision Hacks", "Top 150 nationwide", "Our team placed in the top 150 among 3,000 builders across India with MeetNotes, an offline Android app for meeting notes."],
  ["Udaya 2.0", "2nd place · 2026", "Our team built nuLLm at the DSCE interdepartmental hackathon."],
  ["Altaria v1.0", "1st place · 2026", "Shatru won the Cyber and AI track at this 24-hour hackathon."],
  ["ACM India Summer School", "IISc Bangalore · 2026", "One of 100 students selected nationwide for the programme in Edge AI and Robotics."],
  ["Introduction to Machine Learning", "Silver Elite · 83%", "NPTEL, IIT Kharagpur, July–September 2026."],
  ["Smart India Hackathon", "Internal rounds · 2025 and 2026", "Cleared the college rounds with Gani in 2025 and eRTMAC-NWIS in 2026."],
  ["Confluence", "Top 10 · 2025", "Our team placed in the top ten with StudyAI."],
  ["MakerBlitz", "Appreciation prize", "We used live electronic feedback to stabilise a glider."],
  ["CBSE examinations", "School and subject topper", "98.2% in Grade 10 and 95.2% in Grade 12, where I topped Informatics Practices."],
];

export default function Honors() {
  return (
    <Section id="honors" title="Honors & distinctions">
      {honors.map(([title, result, description]) => (
        <Entry key={title} title={title} meta={result}>
          <p>{description}</p>
        </Entry>
      ))}
    </Section>
  );
}
