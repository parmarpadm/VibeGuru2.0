"use client";

import { useState } from "react";
import {
  Zap,
  ListChecks,
  Calendar,
  Copy,
  Check,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  Target,
} from "lucide-react";
import {
  parsePlanSections,
  stripMarkdown,
  getQuadrantColor,
} from "@/lib/parse-plan";

type PlanViewerProps = {
  markdown: string;
  className?: string;
  compact?: boolean;
};

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

function DoThisFirstCard({ lines }: { lines: string[] }) {
  const text = lines.map(stripMarkdown).join("\n");
  const firstLine = stripMarkdown(lines[0] || "");
  const rest = lines.slice(1).map(stripMarkdown).join(" ");

  return (
    <div className="rounded-xl border border-indigo-500/40 bg-indigo-950/40 p-4">
      <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold uppercase tracking-wide mb-2">
        <Zap className="w-4 h-4" />
        Do This First
      </div>
      <p className="text-white font-semibold text-lg leading-snug">{firstLine}</p>
      {rest && <p className="text-zinc-400 text-sm mt-1">{rest}</p>}
      <div className="mt-3 flex justify-end">
        <CopyButton text={text} />
      </div>
    </div>
  );
}

function TaskList({ lines }: { lines: string[] }) {
  return (
    <div className="space-y-2">
      {lines.map((line, i) => {
        const clean = stripMarkdown(line);
        const qMatch = clean.match(/·\s*(Q[1-4])/);
        const quadrant = qMatch ? qMatch[1] : null;
        const withoutNum = clean.replace(/^\d+\.\s*/, "");

        return (
          <div
            key={i}
            className="flex items-center gap-3 bg-zinc-900/60 border border-zinc-800 rounded-lg px-3 py-2.5"
          >
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-600/30 text-indigo-300 text-xs font-bold flex items-center justify-center">
              {i + 1}
            </span>
            <span className="text-sm text-zinc-200 flex-1 leading-snug">{withoutNum}</span>
            {quadrant && (
              <span
                className={`flex-shrink-0 text-xs px-2 py-0.5 rounded-full border ${getQuadrantColor(quadrant)}`}
              >
                {quadrant}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

function ScheduleList({ lines }: { lines: string[] }) {
  return (
    <div className="space-y-2">
      {lines.map((line, i) => {
        const clean = stripMarkdown(line).replace(/^[-*]\s*/, "");
        const parts = clean.split("→");
        const day = parts[0]?.trim() || clean;
        const task = parts[1]?.trim();

        return (
          <div
            key={i}
            className="flex gap-3 items-start border-l-2 border-cyan-500/50 pl-3 py-1"
          >
            <Calendar className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-zinc-200">{day}</p>
              {task && <p className="text-xs text-zinc-400 mt-0.5">{task}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function HeadstartBlock({ lines, title }: { lines: string[]; title: string }) {
  const [open, setOpen] = useState(true);
  const text = lines.map(stripMarkdown).join("\n");

  return (
    <div className="rounded-xl border border-zinc-700 bg-zinc-900/40 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 gap-2">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex flex-1 items-center justify-between text-left hover:opacity-80 transition-opacity min-w-0"
        >
          <span className="flex items-center gap-2 text-sm font-semibold text-zinc-200">
            <Target className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            {title.includes("Headstart") ? title : "Headstart"}
          </span>
          {open ? (
            <ChevronUp className="w-4 h-4 text-zinc-500 flex-shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-zinc-500 flex-shrink-0" />
          )}
        </button>
        <CopyButton text={text} />
      </div>
      {open && (
        <div className="px-4 pb-4 space-y-1.5 border-t border-zinc-800">
          {lines.map((line, i) => {
            const clean = stripMarkdown(line).replace(/^[-*]\s*/, "");
            if (!clean) return null;
            return (
              <p key={i} className="text-sm text-zinc-300 leading-snug flex gap-2">
                <span className="text-emerald-500 flex-shrink-0">•</span>
                <span>{clean}</span>
              </p>
            );
          })}
        </div>
      )}
    </div>
  );
}

function TipsList({ lines }: { lines: string[] }) {
  return (
    <div className="grid gap-2 sm:grid-cols-3">
      {lines.slice(0, 3).map((line, i) => {
        const clean = stripMarkdown(line).replace(/^[-*]\s*/, "");
        return (
          <div
            key={i}
            className="flex gap-2 bg-amber-950/20 border border-amber-800/20 rounded-lg px-3 py-2"
          >
            <Lightbulb className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-zinc-300 leading-snug">{clean}</p>
          </div>
        );
      })}
    </div>
  );
}

function SectionCard({
  icon: Icon,
  title,
  children,
  accent = "text-zinc-400",
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  accent?: string;
}) {
  return (
    <div className="space-y-3">
      <div className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wide ${accent}`}>
        <Icon className="w-4 h-4" />
        {title}
      </div>
      {children}
    </div>
  );
}

function AnswerCard({ lines }: { lines: string[] }) {
  const text = lines.map(stripMarkdown).join(" ");
  return (
    <p className="text-sm text-zinc-200 leading-relaxed bg-zinc-800/50 rounded-lg px-3 py-2.5 border border-zinc-700/50">
      {text}
    </p>
  );
}

export function PlanViewer({ markdown, className = "", compact = false }: PlanViewerProps) {
  const sections = parsePlanSections(markdown);
  const gap = compact ? "space-y-3" : "space-y-5";

  const findSection = (keywords: string[]) =>
    sections.find((s) =>
      keywords.some((k) => s.title.toLowerCase().includes(k.toLowerCase()))
    );

  const answer = findSection(["answer"]);
  const doFirst = findSection(["do this first", "do now", "first"]);
  const overview = findSection(["overview", "summary", "task summary"]);
  const tasks = findSection(["your tasks", "sub-task", "decomposed"]);
  const schedule = findSection(["schedule"]);
  const headstart = sections.find((s) => s.title.toLowerCase().includes("headstart"));
  const tips = findSection(["tips", "quick wins"]);

  const handled = new Set(
    [answer, doFirst, overview, tasks, schedule, headstart, tips].filter(Boolean)
  );

  const otherSections = sections.filter(
    (s) =>
      !handled.has(s) && !s.title.toLowerCase().includes("priority")
  );

  return (
    <div className={`${gap} ${className}`}>
      {answer && <AnswerCard lines={answer.lines} />}
      {doFirst && <DoThisFirstCard lines={doFirst.lines} />}

      {overview && (
        <p className="text-zinc-400 text-sm border-l-2 border-zinc-700 pl-3">
          {overview.lines.map(stripMarkdown).join(" ")}
        </p>
      )}

      {tasks && (
        <SectionCard icon={ListChecks} title="Your Tasks" accent="text-indigo-400">
          <TaskList lines={tasks.lines} />
        </SectionCard>
      )}

      {schedule && (
        <SectionCard icon={Calendar} title="Schedule" accent="text-cyan-400">
          <ScheduleList lines={schedule.lines} />
        </SectionCard>
      )}

      {headstart && (
        <HeadstartBlock lines={headstart.lines} title={headstart.title} />
      )}

      {tips && (
        <SectionCard icon={Lightbulb} title="Quick Tips" accent="text-amber-400">
          <TipsList lines={tips.lines} />
        </SectionCard>
      )}

      {otherSections.map((section) => (
        <SectionCard key={section.title} icon={ListChecks} title={section.title}>
          <div className="space-y-1">
            {section.lines.map((line, i) => (
              <p key={i} className="text-sm text-zinc-400">
                {stripMarkdown(line)}
              </p>
            ))}
          </div>
        </SectionCard>
      ))}
    </div>
  );
}
