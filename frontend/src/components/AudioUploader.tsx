"use client";

import React, { useRef, useState } from "react";
import { UploadCloud, FileAudio, Loader2, AlertCircle } from "lucide-react";

interface AudioUploaderProps {
  onAnalyze: (file: File) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const ACCEPTED_EXTENSIONS = ".mp3,.wav,.m4a,.ogg,.webm,.flac,.aac";

export function AudioUploader({ onAnalyze, isLoading, error }: AudioUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = (file: File | undefined) => {
    if (!file) return;
    setSelectedFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFileSelect(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile || isLoading) return;
    await onAnalyze(selectedFile);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition ${
          isDragging
            ? "border-indigo-500 bg-indigo-50/60"
            : "border-slate-300 bg-slate-50/70 hover:border-indigo-400 hover:bg-slate-50"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_EXTENSIONS}
          onChange={(e) => handleFileSelect(e.target.files?.[0])}
          className="hidden"
        />

        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
          <UploadCloud className="h-6 w-6" />
        </div>

        <p className="text-sm font-semibold text-slate-900">
          Drop a meeting recording here, or click to browse
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Supports MP3, WAV, M4A, OGG, WEBM, FLAC, AAC up to 25 MB
        </p>
      </div>

      {selectedFile && (
        <div className="mt-4 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <FileAudio className="h-4 w-4 shrink-0 text-indigo-600" />
            <span className="truncate font-medium text-slate-800">{selectedFile.name}</span>
            <span className="shrink-0 text-xs text-slate-500">
              ({(selectedFile.size / (1024 * 1024)).toFixed(2)} MB)
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSelectedFile(null)}
            disabled={isLoading}
            className="ml-3 text-xs font-medium text-slate-500 hover:text-slate-800"
          >
            Clear
          </button>
        </div>
      )}

      {error && (
        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-5 flex justify-end">
        <button
          type="submit"
          disabled={!selectedFile || isLoading}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Transcribing & Analyzing...
            </>
          ) : (
            "Analyze Meeting"
          )}
        </button>
      </div>
    </form>
  );
}