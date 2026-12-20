export default function Socials({ id = "socials" }) {
  return (
    <nav id={id} aria-label="Social profiles" className="profile-links flex flex-wrap gap-6 pt-4 font-medium">
      <a href="https://github.com/anshu2k24">GitHub ↗</a>
      <a href="https://www.linkedin.com/in/anshu2k24/">LinkedIn ↗</a>
      <a href="https://x.com/anshu2k24">X ↗</a>
    </nav>
  );
}
