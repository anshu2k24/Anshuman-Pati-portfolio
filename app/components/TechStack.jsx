const tools = [
  ["Computer vision", "Python, OpenCV, YOLOv8"],
  ["Language models", "PyTorch, Transformers"],
  ["Web and data", "Next.js, PostgreSQL, Supabase"],
];

export default function TechStack() {
  return (
    <section id="techstack" className="scroll-mt-24">
      <h3 className="mb-3 font-hand text-3xl text-blue-600">Tools I use</h3>
      <dl className="divide-y divide-neutral-200 border-y border-neutral-200">
        {tools.map(([area, names]) => (
          <div
            key={area}
            className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-5 sm:items-baseline"
          >
            <dt className="text-sm font-medium text-neutral-600">{area}</dt>
            <dd className="text-base font-medium text-neutral-900 sm:text-lg">{names}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
