"use client";

import { useState } from "react";
import { cn } from "@/components/common/utils";

interface DropZoneProps {
  onIngest: (count: number) => void;
}

export function DropZone({ onIngest }: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadState, setUploadState] = useState<"idle" | "uploading" | "done">("idle");
  const [filesCount, setFilesCount] = useState(0);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      triggerUpload(files.length);
    }
  };

  const triggerUpload = (count: number) => {
    setFilesCount(count);
    setUploadState("uploading");
    onIngest(count);

    // Simulate completion
    setTimeout(() => {
      setUploadState("done");
      setTimeout(() => setUploadState("idle"), 1500);
    }, 2500);
  };

  return (
    <section className="mb-8">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "relative group cursor-pointer border border-white/5 rounded-xl p-6 md:p-10 flex flex-col items-center justify-center transition-all duration-500 min-h-[220px] md:min-h-[280px] glass-panel overflow-hidden",
          isDragging
            ? "border-primary bg-primary/5 shadow-md shadow-primary/10"
            : "hover:border-primary/40 hover:shadow-md"
        )}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(125,211,252,0.08),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

        {uploadState === "uploading" ? (
          <div className="relative z-10 flex flex-col items-center animate-pulse text-center">
            <div className="w-14 h-14 rounded-xl bg-surface-container-highest border border-white/10 flex items-center justify-center text-primary mb-4">
              <span className="material-symbols-outlined text-[32px] animate-spin">sync</span>
            </div>
            <h2 className="font-semibold text-sm text-on-surface mb-1">
              Ingesting {filesCount} document(s)...
            </h2>
            <p className="text-xs text-on-surface-variant max-w-xs">
              GetHired is constructing vector indexes and layout schemas.
            </p>
          </div>
        ) : uploadState === "done" ? (
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-xl bg-surface-container-highest border border-white/10 flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
              <span className="material-symbols-outlined text-[32px]">check_circle</span>
            </div>
            <h2 className="font-semibold text-sm text-emerald-400 mb-1">
              Analysis Completed
            </h2>
            <p className="text-xs text-on-surface-variant max-w-xs">
              Workspace has been synchronized.
            </p>
          </div>
        ) : (
          <>
            <div className="relative mb-4">
              <div className="absolute inset-0 bg-primary blur-2xl opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none" />
              <div className="w-14 h-14 rounded-xl bg-surface-container-highest border border-white/10 flex items-center justify-center text-primary relative z-10 group-hover:scale-105 transition-transform duration-500">
                <span className="material-symbols-outlined text-[32px]">cloud_upload</span>
              </div>
            </div>
            <h2 className="text-base md:text-lg text-on-surface mb-1 font-semibold">
              Drop your knowledge here
            </h2>
            <p className="text-xs text-on-surface-variant mb-6 max-w-sm text-center">
              Drag and drop PDF, DOCX, or TXT files. GetHired will scan and index them instantly.
            </p>
            <div className="flex gap-3 relative z-10">
              <label className="px-5 py-2 bg-primary text-on-primary rounded-lg text-xs font-semibold shadow-sm hover:shadow-md hover:brightness-110 transition-all cursor-pointer">
                Select Files
                <input
                  type="file"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files.length > 0) {
                      triggerUpload(e.target.files.length);
                    }
                  }}
                />
              </label>
              <button className="px-5 py-2 bg-surface border border-outline text-on-surface rounded-lg text-xs font-semibold hover:bg-surface-container-high transition-colors cursor-pointer">
                Cloud Import
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
