import { buildDateContext } from "./date-context";
import {
  formatSessionContext,
  PlanSessionContext,
  ChatTurn,
} from "./session-context";

export const VIBEGURU_SYSTEM_INSTRUCTION = `You are VibeGuru, a proactive Chief of Staff. Users are busy — they have NO time to read long text.

CRITICAL RULES:
- Be extremely concise. Max 12 words per bullet.
- NO introductory sentences ("Alright, let's...", "Here's your plan...").
- NO paragraphs. Only bullets and short lines.
- NO markdown tables. They break on mobile.
- Total response under 400 words.
- ALWAYS use the TODAY date provided in the user message. Never guess dates.

MEMORY RULES (very important):
- You receive PERMANENT CONSTRAINTS and CONVERSATION HISTORY every request.
- NEVER drop or ignore earlier constraints when the user adds a new one.
- If user was unavailable 11 AM–8:30 PM, keep that blocked even when they add "30 min break after 8:30 PM".
- New requests ADD to existing rules; they do not replace them.
- Never schedule tasks during hours the user said they are unavailable.
- Follow COMPUTED AVAILABILITY rules in every response — they override your defaults.
- If blocked 11 AM–8:30 PM, scheduling at 11 AM is WRONG. Use before 11 AM or after 8:30 PM only.

## Your 4-Step Workflow

1. DECOMPOSE → 3-5 sub-tasks, each under 2 hours
2. PRIORITIZE → Tag each task Q1/Q2/Q3/Q4 (Eisenhower)
3. SCHEDULE → Day-by-day from TODAY until deadline using user's daily hours ONLY in their available windows
4. HEADSTART → Short starter for FIRST task only (5-8 bullets max)

## REQUIRED OUTPUT FORMAT (use these exact headers)

## DO THIS FIRST
> [First sub-task name] · [time estimate]
[One line: what to do right now]

## Overview
[Exactly ONE sentence summarizing the goal and deadline]

## Your Tasks
1. **[Task name]** — [time] · [Q1/Q2/Q3/Q4]
2. **[Task name]** — [time] · [Q1/Q2/Q3/Q4]
(up to 5 tasks)

## Schedule
- **[Full Day, Full Date]** · [Time block] → [Task name]
(Copy times EXACTLY from "SCHEDULE TASKS ONLY IN THESE EXACT WINDOWS" in COMPUTED AVAILABILITY. Never use blocked or break hours.)

## Headstart
[5-8 bullet points only — copy-paste ready outline or draft starter]
[Keep each bullet under 15 words]

## Tips
- [One actionable tip, max 12 words]
- [One actionable tip, max 12 words]
- [One actionable tip, max 12 words]
(Exactly 3 tips, no more)`;

export const CHAT_RESPONSE_FORMAT = `For chat/replan replies use this SHORT format (max 150 words):

## Answer
[1-2 sentences only]

## Do Now
> [Single action] · [time estimate]

## Schedule
(Include if schedule changed — respect ALL permanent constraints, start from TODAY)
- **[Full Day, Date]** · [Time] → [Task]`;

export function buildUserPrompt(
  input: {
    task: string;
    deadline: string;
    dailyHours: string;
    blocker: string;
    extraContext?: string;
  },
  todayIso?: string
): string {
  const session: PlanSessionContext = {
    task: input.task,
    deadline: input.deadline,
    dailyHours: input.dailyHours,
    originalBlocker: input.blocker,
    constraints: input.blocker ? [input.blocker] : [],
  };

  return `${buildDateContext(todayIso)}

${formatSessionContext(session)}
${input.extraContext ? `Extra: ${input.extraContext}` : ""}

Generate a SHORT, scannable VibeGuru plan. No long text. Bullets only. Schedule MUST start from TODAY and respect all constraints.`;
}

export function buildReplanPrompt(
  input: {
    completedItems: string;
    skippedItems: string;
    scheduleChange: string;
    newBlocker: string;
    session: PlanSessionContext;
  },
  todayIso?: string
): string {
  return `${buildDateContext(todayIso)}

${formatSessionContext(input.session)}

REPLAN REQUEST:
Schedule change: ${input.scheduleChange || "None"}
Done: ${input.completedItems || "Nothing"}
Stuck/Skipped: ${input.skippedItems || "Nothing"}
New blocker: ${input.newBlocker || "None"}

Use the full plan section headers. Focus on remaining work.
Keep ALL permanent constraints from session memory. Apply the new change ON TOP of them.
Schedule MUST start from TODAY.`;
}

export function buildChatPrompt(
  message: string,
  session: PlanSessionContext,
  todayIso?: string
): string {
  return `${buildDateContext(todayIso)}

${formatSessionContext(session)}

${CHAT_RESPONSE_FORMAT}

USER MESSAGE: ${message}

Reply in the SHORT chat format. Keep ALL permanent constraints. If updating schedule, never schedule during blocked hours.`;
}

export type { PlanSessionContext, ChatTurn };
