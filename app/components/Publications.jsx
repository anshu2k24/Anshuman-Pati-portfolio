export default function Publications() {
  return (
    <section id="writing" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-10">
      <h2 id="publications" className="scroll-mt-24 text-3xl font-bold tracking-tight sm:text-4xl">Research</h2>
      <article className="mt-6 max-w-3xl space-y-3 border-l-2 border-blue-600 pl-5">
        <p className="text-sm text-neutral-600">IEEE TEMSCON-ASPAC 2026 · First author</p>
        <h3 className="text-xl font-semibold">Drishti Scene Collector: Edge-Deployed Computer Vision Architecture for Campus Anomaly Detection</h3>
        <p>We studied how reliably a laptop GPU could process live campus video for events such as falls and crowd formation using multiple YOLOv8 models.</p>
        <a className="inline-block text-blue-700 underline underline-offset-4" href="https://ieeexplore.ieee.org/document/11832862">
          Read the published paper on IEEE Xplore ↗
        </a>
      </article>
    </section>
  );
}
