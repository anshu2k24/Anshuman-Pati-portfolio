import Image from "next/image";
import TechStack from "./TechStack";

export default function About() {
  return (
    <section id="about" className="border-t border-neutral-200/80 py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="mb-10 border-b border-neutral-200 pb-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          About
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Authentic Portrait & Academic Record */}
          <div className="lg:col-span-4 space-y-6">
            {/* Portrait Frame */}
            <div className="space-y-2">
              <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden border border-neutral-200/80 shadow-md bg-neutral-100">
                <Image
                  src="/images/dias_formal.jpeg"
                  alt="Anshuman Pati at Dayananda Sagar Institutions podium"
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover object-[center_12%]  transition-transform duration-300"
                  priority
                />
              </div>
              <p className="text-xs text-neutral-500 text-center">
                Dayananda Sagar Institutions
              </p>
            </div>

            {/* Academic Track Record */}
            <div className="space-y-3.5 py-2">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-500 block font-medium">
                Academic Background
              </span>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between items-center py-1.5 border-b border-neutral-100">
                  <span className="text-neutral-600">B.E. Information Science</span>
                  <span className="font-bold text-neutral-900">9.8 GPA</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-neutral-100">
                  <span className="text-neutral-600">CBSE Grade 10</span>
                  <span className="font-bold text-neutral-900">98.2% (Topper)</span>
                </div>
                <div className="flex justify-between items-center py-1.5">
                  <span className="text-neutral-600">Grade 12 IP</span>
                  <span className="font-bold text-neutral-900">95.2% (Topper)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-9 lg:col-span-8">
            <div className="space-y-5 text-base leading-relaxed text-neutral-700 sm:text-lg">
              <p className="text-2xl font-medium leading-snug text-neutral-900 sm:text-3xl">
                I study Information Science and Engineering at Dayananda Sagar College of Engineering in Bengaluru.
              </p>
              <p>
                How do you know a model has forgotten a fact? With nuLLm, I tested whether
                changing the wording of a question could still bring that fact back. For Shatru,
                I looked inside Phi-3-mini, tracking how its activations changed across 13 layers
                when a hidden trigger appeared.
              </p>
              <p>
                On Drishti, I led a team of four building a campus safety system. We had 6 GB
                of GPU memory on a laptop. I combined pose estimation, object detection and
                segmentation to process live video at 22–25 frames per second.
              </p>
              <p>
                Outside of coding, I edit videos for myself and my college club. I can spend
                a surprising amount of time looking for the right shot to go with a line of voice-over.
              </p>
            </div>
            <TechStack />
          </div>
        </div>
      </div>
    </section>
  );
}
