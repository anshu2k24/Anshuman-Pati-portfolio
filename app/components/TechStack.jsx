const tools = [
  ["Computer vision", "Python, OpenCV, YOLOv8"],
  ["Language models", "PyTorch, Transformers"],
  ["Web and data", "Next.js, PostgreSQL, Supabase"],
];

const moreTools = [
  ["Languages", "JavaScript, TypeScript, C, C++, SQL"],
  ["ML and analysis", "TensorFlow, Pandas, Phi-3-mini, RAG pipelines"],
  ["Web development", "HTML, CSS, React, Tailwind CSS, Node.js, Express.js, WebSockets"],
  ["Infrastructure", "Git, GitHub, Docker, Google Cloud, Vercel, Render, MongoDB Atlas"],
  ["Automation", "n8n, WhatsApp API"],
  ["Hardware and video", "ESP32, Arduino Uno, MPU6050, SG90 servos, RTSP"],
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
      <details className="entry group">
        <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-medium text-blue-700">
          <span className="group-open:hidden">More tools I’ve worked with</span>
          <span className="hidden group-open:inline">Show fewer tools</span>
          <span aria-hidden="true" className="text-xl group-open:rotate-45">+</span>
        </summary>
        <dl className="space-y-4">
          {moreTools.map(([area, names]) => (
            <div key={area} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-5">
              <dt className="text-sm font-medium text-neutral-600">{area}</dt>
              <dd>{names}</dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  );
}
