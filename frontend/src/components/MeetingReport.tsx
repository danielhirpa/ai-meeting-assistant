"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Circle,
  ClipboardCopy,
  Check,
  FileText,
  Lightbulb,
  ListChecks,
  MessageSquareText,
} from "lucide-react";
import { MeetingAnalysisResult } from "../types/meeting";

interface MeetingReportProps {
  data: MeetingAnalysisResult;
}

function priorityBadgeClass(priority: string): string {
  switch (priority.toLowerCase()) {
    case "high":
      return "bg-rose-100 text-rose-700 border-rose-200";
    case "low":
      return "bg-emerald-100 text-emerald-700 border-emerald-200";
    default:
      return "bg-amber-100 text-amber-800 border-amber-200";
  }
}

export function MeetingReport({ data }: MeetingReportProps) {
  const [completedTasks, setCompletedTasks] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);

  const toggleTask = (index: number) => {
    setCompletedTasks((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const handleCopyMarkdown = async () => {
    const lines: string[] = [
      `# ${data.title}`,
      "",
      "## Executive Summary",
      data.summary,
      "",
      "## Key Topics",
      ...data.key_topics.map((t) => `- ${t}`),
      "",
      "## Decisions",
      ...data.decisions.map((d) => `- **${d.decision}**${d.context ? ` — ${d.context}` : ""}`),
      "",
      "## Action Items",
      ...data.action_items.map(
        (a) =>
          `- [${a.priority.toUpperCase()}] ${a.task}` +
          `${a.assignee ? ` (Owner: ${a.assignee})` : ""}` +
          `${a.due_date ? ` [Due: ${a.due_date}]` : ""}`
      ),
      "",
      "## Transcript",
      ...data.transcript.map(
        (turn) => `- **${turn.speaker}**${turn.timestamp ? ` [${turn.timestamp}]` : ""}: ${turn.text}`
      ),
    ];

    await navigator.clipboard.writeText(lines.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header & Export */}
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            Meeting Analysis
          </span>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">{data.title}</h2>
          {data.key_topics.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {data.key_topics.map((topic, idx) => (
                <span
                  key={idx}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  {topic}
                </span>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopyMarkdown}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" />
              Copied Markdown
            </>
          ) : (
            <>
              <ClipboardCopy className="h-4 w-4" />
              Copy Markdown Notes
            </>
          )}
        </button>
      </div>

      {/* Executive Summary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-3 flex items-center gap-2 text-slate-900">
          <FileText className="h-5 w-5 text-indigo-600" />
          <h3 className="text-lg font-semibold">Executive Summary</h3>
        </div>
        <p className="leading-relaxed text-slate-700">{data.summary}</p>
      </section>

      {/* Decisions & Action Items Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Decisions */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2 text-slate-900">
            <Lightbulb className="h-5 w-5 text-amber-500" />
            <h3 className="text-lg font-semibold">Key Decisions ({data.decisions.length})</h3>
          </div>

          {data.decisions.length === 0 ? (
            <p className="text-sm text-slate-500">No explicit decisions detected.</p>
          ) : (
            <ul className="space-y-3">
              {data.decisions.map((item, idx) => (
                <li key={idx} className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5">
                  <p className="text-sm font-semibold text-slate-900">{item.decision}</p>
                  {item.context && (
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.context}</p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Action Items */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2 text-slate-900">
            <ListChecks className="h-5 w-5 text-emerald-600" />
            <h3 className="text-lg font-semibold">Action Items ({data.action_items.length})</h3>
          </div>

          {data.action_items.length === 0 ? (
            <p className="text-sm text-slate-500">No action items extracted.</p>
          ) : (
            <ul className="space-y-3">
              {data.action_items.map((item, idx) => {
                const isDone = Boolean(completedTasks[idx]);
                return (
                  <li
                    key={idx}
                    onClick={() => toggleTask(idx)}
                    className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 transition hover:border-slate-200"
                  >
                    {isDone ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p
                          className={`text-sm font-medium ${
                            isDone ? "text-slate-400 line-through" : "text-slate-900"
                          }`}
                        >
                          {item.task}
                        </p>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase ${priorityBadgeClass(
                            item.priority
                          )}`}
                        >
                          {item.priority}
                        </span>
                      </div>
                      {(item.assignee || item.due_date) && (
                        <div className="mt-1.5 flex flex-wrap gap-3 text-xs text-slate-500">
                          {item.assignee && <span>Owner: {item.assignee}</span>}
                          {item.due_date && <span>Due: {item.due_date}</span>}
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      {/* Transcript */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2 text-slate-900">
          <MessageSquareText className="h-5 w-5 text-indigo-600" />
          <h3 className="text-lg font-semibold">Speaker Transcript ({data.transcript.length})</h3>
        </div>

        {data.transcript.length === 0 ? (
          <p className="text-sm text-slate-500">No transcript turns available.</p>
        ) : (
          <div className="space-y-3">
            {data.transcript.map((turn, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-100 bg-slate-50/60 p-3.5"
              >
                <div className="mb-1 flex items-center gap-2 text-xs font-semibold">
                  <span className="text-indigo-700">{turn.speaker}</span>
                  {turn.timestamp && (
                    <span className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[11px] text-slate-600">
                      {turn.timestamp}
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-slate-800">{turn.text}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}