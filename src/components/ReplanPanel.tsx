"use client";

import { useState } from "react";
import { Loader2, RefreshCw, Send, MessageCircle, AlertCircle } from "lucide-react";
import { PlanViewer } from "@/components/PlanViewer";

type ReplanPanelProps = {
  onReplan: (data: {
    scheduleChange: string;
    completedItems: string;
    skippedItems: string;
    newBlocker: string;
  }) => Promise<void>;
  loading?: boolean;
};

export function ReplanPanel({ onReplan, loading = false }: ReplanPanelProps) {
  const [scheduleChange, setScheduleChange] = useState("");
  const [completed, setCompleted] = useState("");
  const [skipped, setSkipped] = useState("");
  const [blocker, setBlocker] = useState("");
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
      >
        <RefreshCw className="w-4 h-4" />
        Plans changed? Replan remaining tasks
      </button>
    );
  }

  return (
    <div className="border border-zinc-700 rounded-lg p-4 space-y-3 bg-zinc-900/50">
      <h3 className="text-sm font-semibold text-white">Replan My Schedule</h3>
      <input
        placeholder="What do you want to change in the schedule?"
        className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white placeholder:text-zinc-500"
        value={scheduleChange}
        onChange={(e) => setScheduleChange(e.target.value)}
      />
      <input
        placeholder="What did you complete?"
        className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
        value={completed}
        onChange={(e) => setCompleted(e.target.value)}
      />
      <input
        placeholder="What did you skip or get stuck on?"
        className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
        value={skipped}
        onChange={(e) => setSkipped(e.target.value)}
      />
      <input
        placeholder="Any new blocker?"
        className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
        value={blocker}
        onChange={(e) => setBlocker(e.target.value)}
      />
      <button
        type="button"
        disabled={loading}
        onClick={() =>
          onReplan({
            scheduleChange,
            completedItems: completed,
            skippedItems: skipped,
            newBlocker: blocker,
          })
        }
        className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-60 text-white text-sm px-4 py-2 rounded-lg"
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <RefreshCw className="w-4 h-4" />
        )}
        Update Plan
      </button>
    </div>
  );
}

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  isError?: boolean;
};

type ChatPanelProps = {
  onSend: (message: string) => Promise<void>;
  messages: ChatMessage[];
  loading?: boolean;
};

export function ChatPanel({ onSend, messages, loading = false }: ChatPanelProps) {
  const [input, setInput] = useState("");
  const hasMessages = messages.length > 0 || loading;

  return (
    <div className="border border-zinc-700 rounded-xl overflow-hidden bg-zinc-900/50">
      <div
        className={`px-4 py-2.5 flex items-center gap-2 text-sm font-medium text-zinc-300 ${
          hasMessages ? "border-b border-zinc-700" : ""
        }`}
      >
        <MessageCircle className="w-4 h-4 text-indigo-400" />
        Ask VibeGuru
      </div>

      {hasMessages && (
        <div className="max-h-80 overflow-y-auto p-3 space-y-3">
          {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="flex justify-end">
              <div className="max-w-[85%] rounded-xl rounded-br-sm bg-indigo-600/30 border border-indigo-500/30 px-3 py-2 text-sm text-indigo-100">
                {m.content}
              </div>
            </div>
          ) : m.isError ? (
            <div key={i} className="flex justify-start">
              <div className="max-w-[95%] flex items-start gap-2 rounded-xl rounded-bl-sm bg-amber-950/40 border border-amber-700/40 px-3 py-2.5">
                <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-amber-100/90">{m.content}</p>
              </div>
            </div>
          ) : (
            <div key={i} className="flex justify-start">
              <div className="max-w-[95%] w-full rounded-xl rounded-bl-sm bg-zinc-800/80 border border-zinc-700/50 px-3 py-3">
                <PlanViewer markdown={m.content} compact />
              </div>
            </div>
          )
        )}

        {loading && (
          <div className="flex items-center gap-2 text-zinc-500 text-sm px-1">
            <Loader2 className="w-4 h-4 animate-spin" />
            Thinking...
          </div>
        )}
        </div>
      )}

      <div
        className={`flex items-end bg-zinc-950/50 ${
          hasMessages ? "border-t border-zinc-700" : ""
        }`}
      >
        <textarea
          rows={2}
          className="flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none resize-none min-h-[4.5rem]"
          placeholder='I only have 30 minutes today — what should I do?'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
              e.preventDefault();
              if (!input.trim() || loading) return;
              const msg = input.trim();
              setInput("");
              onSend(msg);
            }
          }}
          disabled={loading}
        />
        <button
          type="button"
          disabled={loading || !input.trim()}
          onClick={async () => {
            if (!input.trim() || loading) return;
            const msg = input.trim();
            setInput("");
            await onSend(msg);
          }}
          className="px-4 py-3 text-indigo-400 hover:text-indigo-300 disabled:opacity-40 transition-colors self-end"
          title="Send (Ctrl+Enter)"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
}
