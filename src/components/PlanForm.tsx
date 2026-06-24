"use client";

import { useState } from "react";
import { Loader2, Wand2 } from "lucide-react";
import { VoiceInputButton } from "./VoiceInputButton";

type PlanFormData = {
  task: string;
  deadline: string;
  dailyHours: string;
  blocker: string;
};

type PlanFormProps = {
  onSubmit: (data: PlanFormData) => Promise<void>;
  loading?: boolean;
};

export function PlanForm({ onSubmit, loading = false }: PlanFormProps) {
  const [form, setForm] = useState<PlanFormData>({
    task: "",
    deadline: "",
    dailyHours: "2 hours",
    blocker: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
          What is the task?
        </label>
        <div className="relative">
          <textarea
            required
            rows={3}
            placeholder="e.g. Marketing presentation due Friday morning, 15 slides with competitor analysis"
            className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg pl-3 pr-10 py-2 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={form.task}
            onChange={(e) => setForm({ ...form, task: e.target.value })}
          />
          <div className="absolute right-2 top-2 z-10">
            <VoiceInputButton
              onTranscript={(text) => setForm((f) => ({ ...f, task: f.task ? `${f.task} ${text}` : text }))}
              compact={true}
              className="p-1 h-7 w-7 bg-transparent border-none hover:bg-zinc-200 dark:hover:bg-zinc-800/80 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            />
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
            When is the deadline?
          </label>
          <div className="relative">
            <input
              required
              type="text"
              placeholder="e.g. Friday 9 AM, June 27"
              className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg pl-3 pr-10 py-2 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 z-10">
              <VoiceInputButton
                onTranscript={(text) => setForm((f) => ({ ...f, deadline: text }))}
                compact={true}
                className="p-1 h-7 w-7 bg-transparent border-none hover:bg-zinc-200 dark:hover:bg-zinc-800/80 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              />
            </div>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
            Daily available time
          </label>
          <input
            required
            type="text"
            placeholder="e.g. 2 hours per day"
            className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={form.dailyHours}
            onChange={(e) => setForm({ ...form, dailyHours: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
          Biggest blocker
        </label>
        <div className="relative">
          <input
            type="text"
            placeholder="e.g. Back-to-back meetings Mon–Wed, easily distracted"
            className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg pl-3 pr-10 py-2 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={form.blocker}
            onChange={(e) => setForm({ ...form, blocker: e.target.value })}
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 z-10">
            <VoiceInputButton
              onTranscript={(text) => setForm((f) => ({ ...f, blocker: f.blocker ? `${f.blocker} ${text}` : text }))}
              compact={true}
              className="p-1 h-7 w-7 bg-transparent border-none hover:bg-zinc-200 dark:hover:bg-zinc-800/80 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-lg transition-colors cursor-pointer"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            VibeGuru is planning...
          </>
        ) : (
          <>
            <Wand2 className="w-4 h-4" />
            Generate My Action Plan
          </>
        )}
      </button>
    </form>
  );
}

export type { PlanFormData };
