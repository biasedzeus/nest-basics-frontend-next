"use client";

import { useState } from "react";
import { cn } from "@/components/common/utils";

interface PDFViewerProps {
  activePanel: "chat" | "document";
}

export function PDFViewer({ activePanel }: PDFViewerProps) {
  const [zoom, setZoom] = useState(100);
  const [page, setPage] = useState(4);
  const [activeTool, setActiveTool] = useState<"draw" | "comment" | null>(null);

  return (
    <section
      className={cn(
        "flex-1 flex flex-col bg-surface-container-lowest overflow-hidden relative border-l border-outline-variant/10 transition-all duration-300 h-full",
        activePanel === "document" ? "flex" : "hidden lg:flex"
      )}
    >
      {/* Dynamic Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, var(--primary) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Tool Bar */}
      <div className="h-12 glass-surface border-b border-outline-variant/20 flex items-center justify-between px-4 z-40">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5 bg-surface-container/50 rounded-lg p-0.5 border border-outline-variant/30">
            <button
              onClick={() => setZoom((prev) => Math.max(50, prev - 25))}
              className="p-1 hover:bg-surface-container-highest rounded transition-colors text-on-surface-variant cursor-pointer flex items-center"
              title="Zoom Out"
            >
              <span className="material-symbols-outlined text-base">zoom_out</span>
            </button>
            <span className="text-[10px] font-bold text-on-surface w-9 text-center">{zoom}%</span>
            <button
              onClick={() => setZoom((prev) => Math.min(200, prev + 25))}
              className="p-1 hover:bg-surface-container-highest rounded transition-colors text-on-surface-variant cursor-pointer flex items-center"
              title="Zoom In"
            >
              <span className="material-symbols-outlined text-base">zoom_in</span>
            </button>
          </div>
          <div className="w-px h-4 bg-outline-variant/20 mx-1" />
          <div className="flex items-center gap-0.5">
            <button
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              className="p-1 hover:bg-surface-container-highest rounded transition-colors text-on-surface-variant cursor-pointer flex items-center"
              title="Previous Page"
            >
              <span className="material-symbols-outlined text-base">chevron_left</span>
            </button>
            <span className="text-[10px] font-medium text-on-surface px-1">Page {page} of 12</span>
            <button
              onClick={() => setPage((prev) => Math.min(12, prev + 1))}
              className="p-1 hover:bg-surface-container-highest rounded transition-colors text-on-surface-variant cursor-pointer flex items-center"
              title="Next Page"
            >
              <span className="material-symbols-outlined text-base">chevron_right</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setActiveTool((prev) => (prev === "draw" ? null : "draw"))}
            className={cn(
              "p-1.5 rounded transition-colors cursor-pointer flex items-center",
              activeTool === "draw"
                ? "bg-primary text-on-primary shadow-sm"
                : "hover:bg-primary/10 hover:text-primary text-on-surface-variant"
            )}
            title="Draw"
          >
            <span className="material-symbols-outlined text-base">edit</span>
          </button>
          <button
            onClick={() => setActiveTool((prev) => (prev === "comment" ? null : "comment"))}
            className={cn(
              "p-1.5 rounded transition-colors cursor-pointer flex items-center",
              activeTool === "comment"
                ? "bg-primary text-on-primary shadow-sm"
                : "hover:bg-primary/10 hover:text-primary text-on-surface-variant"
            )}
            title="Comment"
          >
            <span className="material-symbols-outlined text-base">add_comment</span>
          </button>
          <div className="w-px h-4 bg-outline-variant/20 mx-1" />
          <button className="p-1.5 hover:bg-primary/10 hover:text-primary rounded transition-colors text-on-surface-variant cursor-pointer flex items-center">
            <span className="material-symbols-outlined text-base">download</span>
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 flex flex-col items-center gap-6 custom-scrollbar">
        <div
          className="w-full max-w-[720px] aspect-[1/1.414] bg-white rounded relative overflow-hidden flex-shrink-0 pdf-page-depth transition-all duration-500 hover:scale-[1.002] origin-top border border-outline-variant"
          style={{ transform: `scale(${zoom / 100})` }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDfbNbbU4jbMXbcMz3kXY5F7oTaO-nO7bWSrLXNSW7IT2h3xYo6AJxclYY5lFxarbNZXMtSIP6CfWo2VXpajykbXvIXK7nBT_YVZFuHDhd189cGxe3jBRG7yVSI6_a6KjCyuH75Lzf30yjTQNrOHyNQAZX5F1UNecxF9ubwhNSiRKSQYzBGDY4w01xmjFlTv9v0dz1d7UstMv_2W5G34bOXNcWQmlsqUONF9IvzPGoCyHfB3kjEwXKOUz_0yi52wvIeCIZE3qHcjJwq')",
            }}
          >
            {page === 4 && (
              <div className="absolute top-[27%] left-[10%] w-[80%] h-24 bg-primary/5 border border-primary/40 rounded backdrop-blur-[0.5px] shadow-[0_0_12px_rgba(125,211,252,0.1)] flex items-center justify-center">
                {activeTool === "comment" && (
                  <div className="bg-surface/90 text-on-surface text-[10px] p-1.5 rounded shadow border border-outline-variant animate-fade-in pointer-events-none">
                    Comment Active: Click to annotate.
                  </div>
                )}
                {activeTool === "draw" && (
                  <div className="bg-surface/90 text-on-surface text-[10px] p-1.5 rounded shadow border border-outline-variant animate-fade-in pointer-events-none">
                    Draw Active: Hold mouse to draw.
                  </div>
                )}
              </div>
            )}

            {/* AI Annotation Pin */}
            <div className="absolute top-[27%] right-4 flex items-center gap-2">
              <div className="bg-primary px-2.5 py-1 rounded-full shadow shadow-primary/30 flex items-center gap-1.5 ai-indicator">
                <span className="material-symbols-outlined text-xs text-on-primary">auto_awesome</span>
                <span className="text-[9px] font-bold text-on-primary uppercase tracking-tighter">Insights Found</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
