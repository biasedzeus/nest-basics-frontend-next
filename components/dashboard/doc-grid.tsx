"use client";

import { cn } from "@/components/common/utils";

interface DocumentItem {
  id: string;
  name: string;
  type: "PDF" | "DOCX" | "TXT";
  updatedAt: string;
  status: "Analyzed" | "Processing" | "Live";
  bgUrl?: string;
}

interface DocGridProps {
  documents: DocumentItem[];
  onDocClick: (id: string) => void;
}

export function DocGrid({ documents, onDocClick }: DocGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {documents.map((doc) => (
        <div
          key={doc.id}
          onClick={() => onDocClick(doc.id)}
          className="glass-card border border-outline-variant rounded-xl p-4 hover:shadow-md hover:border-primary/30 transition-all duration-300 group cursor-pointer"
        >
          <div className="h-32 rounded-lg bg-surface-container-low mb-4 overflow-hidden relative border border-outline-variant/30">
            {doc.bgUrl ? (
              <div
                className="w-full h-full bg-cover bg-center opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                style={{ backgroundImage: `url('${doc.bgUrl}')` }}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-on-surface/5 group-hover:scale-105 transition-transform duration-300">
                <span className="material-symbols-outlined text-[48px]">description</span>
              </div>
            )}
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-surface/85 backdrop-blur-md border border-outline-variant/30 text-[9px] font-bold text-on-surface-variant uppercase tracking-wider">
              {doc.type}
            </div>
          </div>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h4 className="font-semibold text-xs text-on-surface mb-0.5 group-hover:text-primary transition-colors truncate">
                {doc.name}
              </h4>
              <p className="text-[10px] text-on-surface-variant opacity-75">{doc.updatedAt}</p>
            </div>
            <div
              className={cn(
                "flex items-center gap-1 px-2 py-0.5 rounded-full border text-[9px] font-bold uppercase tracking-wider flex-shrink-0",
                doc.status === "Analyzed"
                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                  : doc.status === "Live"
                  ? "bg-primary/10 text-primary border-primary/20"
                  : "bg-amber-500/10 text-amber-400 border-amber-500/20"
              )}
            >
              <span
                className={cn(
                  "w-1 h-1 rounded-full",
                  doc.status === "Analyzed"
                    ? "bg-emerald-400"
                    : doc.status === "Live"
                    ? "bg-primary animate-pulse"
                    : "bg-amber-400"
                )}
              />
              <span>{doc.status}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
