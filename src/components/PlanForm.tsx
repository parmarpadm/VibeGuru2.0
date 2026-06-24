"use client";

import { useState } from "react";
import { Loader2, Wand2 } from "lucide-react";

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
        <label className="block text-sm font-medium text-zinc-300 mb-1.5">
          What is the task?
        </label>
        <textarea
          required
          rows={3}
          placeholder="e.g. Marketing presentation due Friday morning, 15 slides with competitor analysis"
          className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={form.task}
          onChange={(e) => setForm({ ...form, task: e.target.value })}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1.5">
            When is the deadline?
          </label>
          <input
            required
            type="text"
            placeholder="e.g. Friday 9 AM, June 27"
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={form.deadline}
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1.5">
            Daily available time
          </label>
          <input
            required
            type="text"
            placeholder="e.g. 2 hours per day"
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={form.dailyHours}
            onChange={(e) => setForm({ ...form, dailyHours: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-1.5">
          Biggest blocker
        </label>
        <input
          type="text"
          placeholder="e.g. Back-to-back meetings Mon–Wed, easily distracted"
          className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={form.blocker}
          onChange={(e) => setForm({ ...form, blocker: e.target.value })}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-lg transition-colors"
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
