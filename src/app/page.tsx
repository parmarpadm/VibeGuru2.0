import {
  Brain,
  Calendar,
  CheckCircle2,
  Sparkles,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HomeHeroCTA } from "@/components/HomeHeroCTA";

const features = [
  {
    icon: Brain,
    title: "Decompose",
    desc: "Breaks big tasks into 3–5 sub-tasks under 2 hours each.",
  },
  {
    icon: Zap,
    title: "Prioritize",
    desc: "Ranks work using the Eisenhower Matrix — urgent vs important.",
  },
  {
    icon: Calendar,
    title: "Schedule",
    desc: "Builds a day-by-day plan using your actual available hours.",
  },
  {
    icon: CheckCircle2,
    title: "Headstart",
    desc: "Drafts outlines, emails, or research so you never start from zero.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main>
        <section className="max-w-6xl mx-auto px-4 py-20 text-center">


          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-4">
            Your deadline is messy.
            <br />
            <span className="gradient-text">VibeGuru makes it doable.</span>
          </h1>

          <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-8">
            An AI Chief of Staff that decomposes tasks, prioritizes with the
            Eisenhower Matrix, schedules deep work, and gives you a ready-to-use
            headstart — not just another reminder.
          </p>

          <HomeHeroCTA />
        </section>

        <section className="max-w-6xl mx-auto px-4 pb-20">
          <h2 className="text-2xl font-semibold text-center mb-10">
            How VibeGuru Works
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="glow-card rounded-xl p-6">
                <f.icon className="w-8 h-8 text-indigo-400 mb-3" />
                <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-zinc-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-zinc-800 bg-zinc-950/50 py-16">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-xl font-semibold mb-4">Example</h2>
            <blockquote className="text-zinc-400 italic border-l-2 border-indigo-500 pl-4 text-left">
              &quot;I have a marketing presentation due Friday morning, but
              I&apos;m swamped with meetings all week.&quot;
            </blockquote>
            <p className="text-sm text-zinc-500 mt-4">
              VibeGuru returns a prioritized schedule + slide outline you can
              edit immediately.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800 py-6 text-center text-sm text-zinc-500">
        Built by Padm Parmar · Powered by Google Gemini & Firebase
      </footer>
    </div>
  );
}
