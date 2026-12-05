"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import { AudioUploader } from "../components/AudioUploader";
import { MeetingReport } from "../components/MeetingReport";
import { MeetingAnalysisResult } from "../types/meeting";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function HomePage() {
  const [report, setReport] = useState<MeetingAnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (file: File) => {
    setIsLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(`${API_BASE_URL}/api/meetings/analyze`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        let message = `Request failed with status ${response.status}`;
        try {
          const errBody = await response.json();
          if (errBody?.detail) {
            message = typeof errBody.detail === "string" ? errBody.detail : JSON.stringify(errBody.detail);
          }
        } catch {
          // Ignore JSON parse fallback
        }
        throw new Error(message);
      }

      const data: MeetingAnalysisResult = await response.json();
      setReport(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <header className="space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" />
            AI Meeting Assistant
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Meeting Transcription, Decisions & Action Items
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Upload a meeting recording to generate a speaker-labeled transcript, executive
            summary, key decisions, and trackable action items.
          </p>
        </header>

        <AudioUploader onAnalyze={handleAnalyze} isLoading={isLoading} error={error} />

        {report && <MeetingReport data={report} />}
      </div>
    </main>
  );
}